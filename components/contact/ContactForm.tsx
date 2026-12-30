"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { AlertCircle, Check, CheckCircle2, Copy, Loader2, Mail, Send } from "lucide-react";

import { cn } from "@/lib/cn";
import {
  CONTACT_LIMITS,
  ENQUIRY_CATEGORIES,
  validateContactPayload,
  type ContactApiResponse,
  type ContactFieldErrors,
  type ContactFieldName,
  type ContactFormStatus,
  type ContactFormValues,
  type EnquiryCategory,
} from "@/lib/contact/schema";
import { SITE_CONFIG } from "@/lib/site-config";

const INITIAL_VALUES: ContactFormValues = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
  category: "",
  companyUrl: "",
};

const FIELD_ORDER: ContactFieldName[] = ["fullName", "email", "category", "subject", "message"];

export function ContactForm() {
  const formId = useId();
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [status, setStatus] = useState<ContactFormStatus>("idle");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [bannerMessage, setBannerMessage] = useState<string>("");
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const isSending = status === "sending";

  function focusFirstInvalidField(errors: ContactFieldErrors) {
    for (const field of FIELD_ORDER) {
      if (!errors[field]) continue;
      if (field === "fullName") {
        fullNameRef.current?.focus();
        return;
      }
      if (field === "email") {
        emailRef.current?.focus();
        return;
      }
      if (field === "subject") {
        subjectRef.current?.focus();
        return;
      }
      if (field === "message") {
        messageRef.current?.focus();
        return;
      }
    }
  }

  function updateField<K extends keyof ContactFormValues>(key: K, nextValue: ContactFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: nextValue }));
    if (key in fieldErrors) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key as ContactFieldName];
        return next;
      });
    }
    if (status === "error") {
      setStatus("idle");
      setBannerMessage("");
    }
  }

  function toggleCategory(category: EnquiryCategory) {
    if (isSending) return;
    const nextValue = values.category === category ? "" : category;
    updateField("category", nextValue);
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  }

  function handleResetAfterSent() {
    setValues(INITIAL_VALUES);
    setFieldErrors({});
    setBannerMessage("");
    setStatus("idle");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;

    const clientCheck = validateContactPayload(values);
    if (!clientCheck.ok) {
      setFieldErrors(clientCheck.fieldErrors);
      setBannerMessage(clientCheck.message);
      setStatus("error");
      focusFirstInvalidField(clientCheck.fieldErrors);
      return;
    }

    setStatus("sending");
    setFieldErrors({});
    setBannerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
      });

      let payload: ContactApiResponse | null = null;
      try {
        payload = (await response.json()) as ContactApiResponse;
      } catch {
        payload = null;
      }

      if (response.ok && payload && payload.ok && typeof payload.id === "string" && payload.id.length > 0) {
        setStatus("sent");
        setBannerMessage(payload.message);
        setFieldErrors({});
        setValues(INITIAL_VALUES);
        return;
      }

      const errorText =
        payload && !payload.ok && payload.error
          ? payload.error
          : "Unable to send your enquiry right now. Your details have been preserved — please try again or email directly.";

      const nextFieldErrors = payload && !payload.ok && payload.fieldErrors ? payload.fieldErrors : {};

      setFieldErrors(nextFieldErrors);
      setBannerMessage(errorText);
      setStatus("error");

      if (Object.keys(nextFieldErrors).length > 0) {
        focusFirstInvalidField(nextFieldErrors);
      }
    } catch {
      setBannerMessage(
        "Network error while sending your enquiry. Your message is still intact — please check your connection and retry or email directly."
      );
      setStatus("error");
    }
  }

  const fullNameId = `${formId}-fullName`;
  const emailId = `${formId}-email`;
  const subjectId = `${formId}-subject`;
  const messageId = `${formId}-message`;
  const honeypotId = `${formId}-companyUrl`;

  const inputBase =
    "block min-h-[44px] w-full rounded-md border bg-canvas px-3.5 py-2.5 font-display text-base text-ink placeholder:text-ink-muted/70 transition-colors duration-200 ease-editorial focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <div className="w-full" data-form-status={status}>
      {status === "sent" ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-lg border border-success-border bg-success-bg p-6 sm:p-8"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
            <div className="space-y-3">
              <h2 className="font-display text-xl font-semibold tracking-tight text-ink">
                Enquiry sent
              </h2>
              <p className="font-serif text-base leading-relaxed text-ink-muted">
                {bannerMessage || "Thank you for reaching out. Your enquiry has been delivered and I will get back to you soon."}
              </p>
              <button
                type="button"
                onClick={handleResetAfterSent}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-ink bg-ink px-5 py-2.5 font-display text-sm font-medium text-canvas transition-colors duration-200 ease-editorial hover:border-accent hover:bg-accent hover:text-accent-contrast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                Send another enquiry
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          aria-busy={isSending}
          className="space-y-6 rounded-lg border border-hairline bg-surface p-6 sm:p-8"
        >
          {/* Visually hidden honeypot trap for automated spam bots */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "-9999px",
              width: "1px",
              height: "1px",
              overflow: "hidden",
            }}
          >
            <label htmlFor={honeypotId}>Company website</label>
            <input
              id={honeypotId}
              name="companyUrl"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              data-lpignore="true"
              data-1p-ignore="true"
              value={values.companyUrl}
              onChange={(e) => updateField("companyUrl", e.target.value)}
            />
          </div>

          {status === "error" && bannerMessage ? (
            <div
              role="alert"
              aria-live="assertive"
              className="flex items-start gap-3 rounded-md border border-danger-border bg-danger-bg p-4 font-display text-sm text-danger"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden="true" />
              <p className="leading-relaxed">{bannerMessage}</p>
            </div>
          ) : null}

          <fieldset className="space-y-2.5" disabled={isSending}>
            <legend className="font-display text-sm font-medium text-ink">
              Enquiry category{" "}
              <span className="font-normal text-ink-muted">(optional)</span>
            </legend>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Enquiry category">
              {ENQUIRY_CATEGORIES.map((option) => {
                const selected = values.category === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleCategory(option.value)}
                    className={cn(
                      "min-h-[44px] rounded-md border px-3.5 py-2 font-display text-sm font-medium transition-colors duration-200 ease-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                      selected
                        ? "border-accent bg-accent text-accent-contrast"
                        : "border-hairline bg-canvas text-ink hover:border-hairline-strong"
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
            {fieldErrors.category ? (
              <p role="alert" className="font-display text-sm text-danger">
                {fieldErrors.category}
              </p>
            ) : null}
          </fieldset>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor={fullNameId} className="block font-display text-sm font-medium text-ink">
                Full name <span className="text-danger" aria-hidden="true">*</span>
              </label>
              <input
                ref={fullNameRef}
                id={fullNameId}
                name="fullName"
                type="text"
                required
                autoComplete="name"
                maxLength={CONTACT_LIMITS.fullName.max}
                disabled={isSending}
                value={values.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                aria-invalid={Boolean(fieldErrors.fullName)}
                aria-describedby={fieldErrors.fullName ? `${fullNameId}-error` : undefined}
                placeholder="Jane Doe"
                className={cn(
                  inputBase,
                  fieldErrors.fullName ? "border-danger" : "border-hairline focus:border-accent"
                )}
              />
              {fieldErrors.fullName ? (
                <p id={`${fullNameId}-error`} className="font-display text-sm text-danger">
                  {fieldErrors.fullName}
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <label htmlFor={emailId} className="block font-display text-sm font-medium text-ink">
                Email address <span className="text-danger" aria-hidden="true">*</span>
              </label>
              <input
                ref={emailRef}
                id={emailId}
                name="email"
                type="email"
                required
                autoComplete="email"
                maxLength={CONTACT_LIMITS.email.max}
                disabled={isSending}
                value={values.email}
                onChange={(e) => updateField("email", e.target.value)}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? `${emailId}-error` : undefined}
                placeholder="you@company.com"
                className={cn(
                  inputBase,
                  fieldErrors.email ? "border-danger" : "border-hairline focus:border-accent"
                )}
              />
              {fieldErrors.email ? (
                <p id={`${emailId}-error`} className="font-display text-sm text-danger">
                  {fieldErrors.email}
                </p>
              ) : null}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor={subjectId} className="block font-display text-sm font-medium text-ink">
              Subject <span className="text-danger" aria-hidden="true">*</span>
            </label>
            <input
              ref={subjectRef}
              id={subjectId}
              name="subject"
              type="text"
              required
              maxLength={CONTACT_LIMITS.subject.max}
              disabled={isSending}
              value={values.subject}
              onChange={(e) => updateField("subject", e.target.value)}
              aria-invalid={Boolean(fieldErrors.subject)}
              aria-describedby={fieldErrors.subject ? `${subjectId}-error` : undefined}
              placeholder="Backend Engineering Internship — Summer 2026"
              className={cn(
                inputBase,
                fieldErrors.subject ? "border-danger" : "border-hairline focus:border-accent"
              )}
            />
            {fieldErrors.subject ? (
              <p id={`${subjectId}-error`} className="font-display text-sm text-danger">
                {fieldErrors.subject}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor={messageId} className="block font-display text-sm font-medium text-ink">
                Message <span className="text-danger" aria-hidden="true">*</span>
              </label>
              <span className="font-mono text-xs text-ink-muted" aria-live="off">
                {values.message.length} / {CONTACT_LIMITS.message.max}
              </span>
            </div>
            <textarea
              ref={messageRef}
              id={messageId}
              name="message"
              required
              rows={5}
              maxLength={CONTACT_LIMITS.message.max}
              disabled={isSending}
              value={values.message}
              onChange={(e) => updateField("message", e.target.value)}
              aria-invalid={Boolean(fieldErrors.message)}
              aria-describedby={fieldErrors.message ? `${messageId}-error` : `${messageId}-hint`}
              placeholder="Share details about the role, project scope, timeline, or technical problem."
              className={cn(
                inputBase,
                "min-h-[136px] resize-y leading-relaxed",
                fieldErrors.message ? "border-danger" : "border-hairline focus:border-accent"
              )}
            />
            {fieldErrors.message ? (
              <p id={`${messageId}-error`} className="font-display text-sm text-danger">
                {fieldErrors.message}
              </p>
            ) : (
              <p id={`${messageId}-hint`} className="font-display text-xs text-ink-muted">
                Minimum {CONTACT_LIMITS.message.min} characters. Your email will be set as Reply-To.
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={isSending}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-ink bg-ink px-6 py-2.5 font-display text-sm font-medium text-canvas transition-colors duration-200 ease-editorial hover:border-accent hover:bg-accent hover:text-accent-contrast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Sending enquiry…</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send enquiry</span>
                </>
              )}
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {isSending ? "Sending your enquiry, please wait." : ""}
            </span>
          </div>
        </form>
      )}

      {/* Always-available verified direct email alternative */}
      <div className="mt-4 flex flex-col gap-3 rounded-lg border border-hairline bg-surface-subtle p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Mail className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
          <div className="font-display text-sm">
            <span className="text-ink-muted">Prefer email directly? </span>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="editorial-underline font-medium text-ink"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-md border border-hairline bg-surface px-3.5 py-2 font-display text-xs font-medium text-ink transition-colors duration-200 ease-editorial hover:border-hairline-strong hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label={`Copy email address ${SITE_CONFIG.email}`}
        >
          {copiedEmail ? (
            <>
              <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
              <span>Copy email</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
