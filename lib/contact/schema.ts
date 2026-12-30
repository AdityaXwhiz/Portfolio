export const ENQUIRY_CATEGORIES = [
  { value: "internship", label: "Internship opportunity" },
  { value: "full-time", label: "Full-time opportunity" },
  { value: "collaboration", label: "Project collaboration" },
  { value: "general", label: "General enquiry" },
] as const;

export type EnquiryCategory = (typeof ENQUIRY_CATEGORIES)[number]["value"];

export const CONTACT_LIMITS = {
  fullName: { min: 2, max: 100 },
  email: { max: 254 },
  subject: { min: 3, max: 150 },
  message: { min: 10, max: 3000 },
} as const;

export const MAX_CONTACT_BODY_BYTES = 16 * 1024;

export type ContactFormStatus = "idle" | "sending" | "sent" | "error";

export interface ContactFormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  category: EnquiryCategory | "";
  /** Hidden honeypot field — must remain empty for legitimate submissions. */
  companyUrl: string;
}

export interface ValidatedContactData {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  category?: EnquiryCategory;
}

export type ContactFieldName = "fullName" | "email" | "subject" | "message" | "category";

export type ContactFieldErrors = Partial<Record<ContactFieldName, string>>;

export interface ContactApiSuccessResponse {
  ok: true;
  id: string;
  message: string;
}

export interface ContactApiErrorResponse {
  ok: false;
  error: string;
  fieldErrors?: ContactFieldErrors;
  retryAfterSeconds?: number;
}

export type ContactApiResponse = ContactApiSuccessResponse | ContactApiErrorResponse;

export type ContactValidationResult =
  | { ok: true; data: ValidatedContactData }
  | { ok: false; message: string; fieldErrors: ContactFieldErrors };

const CATEGORY_VALUES = new Set<string>(ENQUIRY_CATEGORIES.map((c) => c.value));

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const HEADER_BREAK_PATTERN = /[\r\n]/;

export function isValidEnquiryCategory(value: string): value is EnquiryCategory {
  return CATEGORY_VALUES.has(value);
}

export function getCategoryLabel(category: EnquiryCategory): string {
  const match = ENQUIRY_CATEGORIES.find((item) => item.value === category);
  return match ? match.label : "General enquiry";
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function hasHoneypotValue(raw: unknown): boolean {
  if (!isPlainRecord(raw)) {
    return false;
  }
  const trap = raw.companyUrl;
  return typeof trap === "string" && trap.trim().length > 0;
}

export function validateContactPayload(raw: unknown): ContactValidationResult {
  if (!isPlainRecord(raw)) {
    return {
      ok: false,
      message: "Invalid request body. Please submit the form again.",
      fieldErrors: {},
    };
  }

  const fieldErrors: ContactFieldErrors = {};

  const rawFullName = typeof raw.fullName === "string" ? raw.fullName.trim() : "";
  const rawEmail = typeof raw.email === "string" ? raw.email.trim().toLowerCase() : "";
  const rawSubject = typeof raw.subject === "string" ? raw.subject.trim() : "";
  const rawMessage = typeof raw.message === "string" ? raw.message.trim() : "";
  const rawCategory = typeof raw.category === "string" ? raw.category.trim() : "";

  if (!rawFullName) {
    fieldErrors.fullName = "Please enter your full name.";
  } else if (HEADER_BREAK_PATTERN.test(rawFullName)) {
    fieldErrors.fullName = "Full name must be on a single line.";
  } else if (rawFullName.length < CONTACT_LIMITS.fullName.min) {
    fieldErrors.fullName = `Full name must be at least ${CONTACT_LIMITS.fullName.min} characters.`;
  } else if (rawFullName.length > CONTACT_LIMITS.fullName.max) {
    fieldErrors.fullName = `Full name must be ${CONTACT_LIMITS.fullName.max} characters or fewer.`;
  }

  if (!rawEmail) {
    fieldErrors.email = "Please enter your email address.";
  } else if (
    HEADER_BREAK_PATTERN.test(rawEmail) ||
    rawEmail.length > CONTACT_LIMITS.email.max ||
    !EMAIL_PATTERN.test(rawEmail) ||
    rawEmail.includes("..") ||
    rawEmail.startsWith(".") ||
    rawEmail.split("@")[0]?.endsWith(".")
  ) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (!rawSubject) {
    fieldErrors.subject = "Please enter a subject for your enquiry.";
  } else if (HEADER_BREAK_PATTERN.test(rawSubject)) {
    fieldErrors.subject = "Subject must be on a single line.";
  } else if (rawSubject.length < CONTACT_LIMITS.subject.min) {
    fieldErrors.subject = `Subject must be at least ${CONTACT_LIMITS.subject.min} characters.`;
  } else if (rawSubject.length > CONTACT_LIMITS.subject.max) {
    fieldErrors.subject = `Subject must be ${CONTACT_LIMITS.subject.max} characters or fewer.`;
  }

  if (!rawMessage) {
    fieldErrors.message = "Please enter a message.";
  } else if (rawMessage.length < CONTACT_LIMITS.message.min) {
    fieldErrors.message = `Message must be at least ${CONTACT_LIMITS.message.min} characters.`;
  } else if (rawMessage.length > CONTACT_LIMITS.message.max) {
    fieldErrors.message = `Message must be ${CONTACT_LIMITS.message.max} characters or fewer.`;
  }

  let validatedCategory: EnquiryCategory | undefined;
  if (rawCategory.length > 0) {
    if (!isValidEnquiryCategory(rawCategory)) {
      fieldErrors.category = "Please select a valid enquiry category.";
    } else {
      validatedCategory = rawCategory;
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Please review and correct the highlighted fields.",
      fieldErrors,
    };
  }

  return {
    ok: true,
    data: {
      fullName: rawFullName,
      email: rawEmail,
      subject: rawSubject,
      message: rawMessage,
      ...(validatedCategory ? { category: validatedCategory } : {}),
    },
  };
}
