/**
 * The contact form's shape, shared by the form (client) and its Server Action.
 * No secrets or server-only code here.
 */

export const ENQUIRY_FIELDS = [
  "name",
  "email",
  "phone",
  "contactBy",
  "company",
  "service",
  "message",
] as const;

export type EnquiryField = (typeof ENQUIRY_FIELDS)[number];

export type EnquiryValues = Record<EnquiryField, string>;

export type EnquiryState =
  | { status: "idle" }
  | { status: "sent" }
  | {
      status: "invalid" | "failed";
      message: string;
      errors: Partial<Record<EnquiryField, string>>;
      /** Echoed back so a failed submit doesn't wipe what the visitor typed. */
      values: EnquiryValues;
    };

export const MAX_LENGTH: Record<EnquiryField, number> = {
  name: 100,
  email: 200,
  phone: 30,
  contactBy: 20,
  company: 120,
  service: 60,
  message: 5000,
};

/**
 * "Best way to reach you". Email is the default and the studio's primary
 * channel (PRODUCT.md); WhatsApp and a call need the phone field filled in.
 */
export const CONTACT_METHODS = [
  { value: "email", label: "Email" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "call", label: "Phone call" },
] as const;

export type ContactMethod = (typeof CONTACT_METHODS)[number]["value"];

/** The methods that are useless without a number. */
export const NEEDS_PHONE: readonly ContactMethod[] = ["whatsapp", "call"];

/** The honeypot field: hidden from people, filled in by bots. */
export const TRAP_FIELD = "website";
