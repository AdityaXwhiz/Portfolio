import { getCategoryLabel, type ValidatedContactData } from "./schema";

const HTML_ESCAPE_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

const HTML_ESCAPE_REGEX = /[&<>"']/g;
const CONTROL_CHAR_REGEX = /[\r\n\u0000-\u001F\u007F]+/g;

export function escapeHtml(input: string): string {
  return input.replace(HTML_ESCAPE_REGEX, (char) => HTML_ESCAPE_MAP[char] ?? char);
}

export function sanitizeHeaderValue(input: string): string {
  return input.replace(CONTROL_CHAR_REGEX, " ").trim();
}

export interface RenderedContactEmail {
  subject: string;
  html: string;
  text: string;
}

export function buildContactEmail(
  data: ValidatedContactData,
  submittedAt: Date = new Date()
): RenderedContactEmail {
  const categoryLabel = data.category ? getCategoryLabel(data.category) : "Not specified";
  const safeSubjectHeader = sanitizeHeaderValue(data.subject);
  const subjectPrefix = data.category ? `[Portfolio — ${getCategoryLabel(data.category)}]` : "[Portfolio Enquiry]";
  const subject = `${subjectPrefix} ${safeSubjectHeader}`;
  const submittedAtIso = submittedAt.toISOString();

  const escapedName = escapeHtml(data.fullName);
  const escapedEmail = escapeHtml(data.email);
  const escapedCategory = escapeHtml(categoryLabel);
  const escapedSubject = escapeHtml(data.subject);
  const escapedMessageHtml = escapeHtml(data.message).replace(/\r\n|\r|\n/g, "<br />");
  const escapedTimestamp = escapeHtml(submittedAtIso);

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapedSubject}</title>
  </head>
  <body style="margin:0;padding:24px;background-color:#FAFAF7;color:#14171A;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;line-height:1.6;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E3E4E0;border-radius:8px;overflow:hidden;">
      <tr>
        <td style="padding:24px 28px;border-bottom:1px solid #E3E4E0;background-color:#FAFAF7;">
          <p style="margin:0 0 6px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#5C636B;">
            Portfolio Enquiry
          </p>
          <h1 style="margin:0;font-size:20px;font-weight:600;color:#14171A;">
            ${escapedSubject}
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;border-collapse:collapse;">
            <tr>
              <td style="padding:6px 0;width:120px;font-size:13px;color:#5C636B;vertical-align:top;">From</td>
              <td style="padding:6px 0;font-size:14px;color:#14171A;font-weight:500;">${escapedName}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;width:120px;font-size:13px;color:#5C636B;vertical-align:top;">Reply-To</td>
              <td style="padding:6px 0;font-size:14px;color:#2446C8;">
                <a href="mailto:${escapedEmail}" style="color:#2446C8;text-decoration:none;">${escapedEmail}</a>
              </td>
            </tr>
            <tr>
              <td style="padding:6px 0;width:120px;font-size:13px;color:#5C636B;vertical-align:top;">Category</td>
              <td style="padding:6px 0;font-size:14px;color:#14171A;">${escapedCategory}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;width:120px;font-size:13px;color:#5C636B;vertical-align:top;">Submitted</td>
              <td style="padding:6px 0;font-size:13px;color:#5C636B;">${escapedTimestamp}</td>
            </tr>
          </table>
          <div style="padding:18px 20px;background-color:#FAFAF7;border:1px solid #E3E4E0;border-radius:6px;font-size:15px;color:#14171A;white-space:normal;word-break:break-word;">
            ${escapedMessageHtml}
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;border-top:1px solid #E3E4E0;font-size:12px;color:#5C636B;">
          Reply directly to this email to respond to ${escapedName}.
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    "NEW PORTFOLIO ENQUIRY",
    "----------------------------------------",
    `From:      ${sanitizeHeaderValue(data.fullName)}`,
    `Email:     ${sanitizeHeaderValue(data.email)}`,
    `Category:  ${categoryLabel}`,
    `Subject:   ${safeSubjectHeader}`,
    `Submitted: ${submittedAtIso}`,
    "----------------------------------------",
    "",
    data.message,
  ].join("\n");

  return { subject, html, text };
}
