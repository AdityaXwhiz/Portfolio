import { NextResponse } from "next/server";
import { Resend } from "resend";

import { buildRateLimitHeaders, checkContactRateLimit } from "@/lib/contact/rate-limit";
import { buildContactEmail, sanitizeHeaderValue } from "@/lib/contact/sanitize";
import {
  hasHoneypotValue,
  MAX_CONTACT_BODY_BYTES,
  validateContactPayload,
  type ContactApiErrorResponse,
  type ContactApiSuccessResponse,
} from "@/lib/contact/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface EmailEnvConfig {
  apiKey: string;
  contactEmail: string;
  contactFromEmail: string;
}

const PLACEHOLDER_API_KEY = "re_your_resend_api_key_here";

function getEmailEnvConfig(): { ok: true; config: EmailEnvConfig } | { ok: false; missing: string[] } {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const contactEmail = process.env.CONTACT_EMAIL?.trim() ?? "";
  const contactFromEmail = process.env.CONTACT_FROM_EMAIL?.trim() ?? "";

  const missing: string[] = [];
  if (!apiKey || apiKey === PLACEHOLDER_API_KEY) {
    missing.push("RESEND_API_KEY");
  }
  if (!contactEmail) {
    missing.push("CONTACT_EMAIL");
  }
  if (!contactFromEmail) {
    missing.push("CONTACT_FROM_EMAIL");
  }

  if (missing.length > 0) {
    return { ok: false, missing };
  }

  return {
    ok: true,
    config: { apiKey, contactEmail, contactFromEmail },
  };
}

function jsonError(
  body: ContactApiErrorResponse,
  status: number,
  extraHeaders?: Record<string, string>
): NextResponse<ContactApiErrorResponse> {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export async function POST(request: Request): Promise<NextResponse<ContactApiSuccessResponse | ContactApiErrorResponse>> {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonError(
      { ok: false, error: "Unsupported content type. Please send JSON." },
      415
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonError({ ok: false, error: "Unable to read request body." }, 400);
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_CONTACT_BODY_BYTES) {
    return jsonError(
      { ok: false, error: "Request payload is too large. Please shorten your message." },
      413
    );
  }

  const rateLimit = await checkContactRateLimit(request.headers);
  const rateLimitHeaders = buildRateLimitHeaders(rateLimit);

  if (!rateLimit.allowed) {
    const minutes = Math.ceil(rateLimit.retryAfterSeconds / 60);
    const waitText =
      rateLimit.retryAfterSeconds < 60
        ? `${rateLimit.retryAfterSeconds} seconds`
        : `${minutes} minute${minutes === 1 ? "" : "s"}`;

    return jsonError(
      {
        ok: false,
        error: `Too many enquiries from this address. Please try again in about ${waitText}, or email directly.`,
        retryAfterSeconds: rateLimit.retryAfterSeconds,
      },
      429,
      rateLimitHeaders
    );
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return jsonError(
      { ok: false, error: "Malformed JSON payload." },
      400,
      rateLimitHeaders
    );
  }

  if (hasHoneypotValue(parsedBody)) {
    return jsonError(
      { ok: false, error: "Unable to process enquiry submission." },
      400,
      rateLimitHeaders
    );
  }

  const validation = validateContactPayload(parsedBody);
  if (!validation.ok) {
    return jsonError(
      {
        ok: false,
        error: validation.message,
        fieldErrors: validation.fieldErrors,
      },
      400,
      rateLimitHeaders
    );
  }

  const envCheck = getEmailEnvConfig();
  if (!envCheck.ok) {
    console.error(
      `[api/contact] Email service is not configured. Missing server environment variables: ${envCheck.missing.join(", ")}`
    );
    return jsonError(
      {
        ok: false,
        error:
          "The contact form email service is not configured yet. Please email me directly using the address below.",
      },
      503,
      rateLimitHeaders
    );
  }

  const { apiKey, contactEmail, contactFromEmail } = envCheck.config;
  const rendered = buildContactEmail(validation.data);

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: contactFromEmail,
      to: [contactEmail],
      replyTo: sanitizeHeaderValue(validation.data.email),
      subject: rendered.subject,
      html: rendered.html,
      text: rendered.text,
    });

    if (error || !data?.id) {
      console.error("[api/contact] Resend rejected email delivery:", error ?? "Missing provider message id");
      return jsonError(
        {
          ok: false,
          error:
            "Your message could not be delivered right now. Your draft has been kept — please retry or email me directly.",
        },
        502,
        rateLimitHeaders
      );
    }

    return NextResponse.json<ContactApiSuccessResponse>(
      {
        ok: true,
        id: data.id,
        message: "Thank you — your enquiry has been sent successfully.",
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
          ...rateLimitHeaders,
        },
      }
    );
  } catch (err) {
    console.error("[api/contact] Unexpected error while delivering email via Resend:", err);
    return jsonError(
      {
        ok: false,
        error:
          "An unexpected error occurred while sending your message. Your draft has been kept — please try again or email me directly.",
      },
      502,
      rateLimitHeaders
    );
  }
}

export async function GET(): Promise<NextResponse<ContactApiErrorResponse>> {
  return NextResponse.json(
    { ok: false, error: "Method not allowed. Use POST to submit an enquiry." },
    {
      status: 405,
      headers: {
        Allow: "POST",
        "Cache-Control": "no-store",
      },
    }
  );
}
