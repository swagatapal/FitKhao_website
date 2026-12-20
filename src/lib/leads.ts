/**
 * Shared rules for the website's two lead forms (contact enquiry and call
 * back). Used by the forms in the browser and again by the API routes, so a
 * request that skips the browser is checked the same way.
 */

export const enquiryCategories = [
  { id: "customer", label: "Customer", hint: "Questions about food, plans or your order" },
  { id: "investor", label: "Investor", hint: "Investment and partnership opportunities" },
  { id: "franchisee", label: "Franchisee", hint: "Open a FitKhao outlet or kitchen" },
] as const;

export type EnquiryCategory = (typeof enquiryCategories)[number]["id"];

export const limits = {
  name: 80,
  company: 120,
  email: 120,
  phone: 15,
  subject: 150,
  message: 3000,
  note: 500,
} as const;

/** Version of the terms/privacy text the visitor accepted; stored with each row. */
export const consentVersion = "privacy+terms-v1";

export interface EnquiryInput {
  category: EnquiryCategory;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
  /** Honeypot: real visitors never see or fill it. */
  website?: string;
}

export interface CallbackInput {
  name: string;
  phone: string;
  preferredTime: string;
  note: string;
  consent: boolean;
  website?: string;
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const cleanPhone = (p: string) => p.replace(/\D/g, "").slice(-10);
export const validPhone = (p: string) => /^[6-9]\d{9}$/.test(cleanPhone(p));

const str = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");
const text = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\r\n/g, "\n").trim().slice(0, max) : "");

export const isBusiness = (c: EnquiryCategory) => c !== "customer";

export function normaliseEnquiry(raw: Record<string, unknown>): EnquiryInput {
  const category = enquiryCategories.some((c) => c.id === raw.category) ? (raw.category as EnquiryCategory) : "customer";
  return {
    category,
    fullName: str(raw.fullName, limits.name),
    company: isBusiness(category) ? str(raw.company, limits.company) : "",
    email: str(raw.email, limits.email).toLowerCase(),
    phone: str(raw.phone, limits.phone),
    subject: str(raw.subject, limits.subject),
    message: text(raw.message, limits.message),
    consent: raw.consent === true,
    website: str(raw.website, 200),
  };
}

export function validateEnquiry(v: EnquiryInput): FieldErrors<EnquiryInput> {
  const e: FieldErrors<EnquiryInput> = {};
  if (v.fullName.length < 2) e.fullName = "Enter your full name.";
  if (!emailRe.test(v.email)) e.email = "Enter a valid email address.";
  if (v.phone && !validPhone(v.phone)) e.phone = "Enter a valid 10-digit mobile number, or leave it empty.";
  if (v.subject.length < 3) e.subject = "Add a short subject.";
  if (v.message.length < 10) e.message = "Tell us a little more (at least 10 characters).";
  if (!v.consent) e.consent = "Please accept the Privacy Policy and Terms to send your message.";
  return e;
}

export function normaliseCallback(raw: Record<string, unknown>): CallbackInput {
  return {
    name: str(raw.name, limits.name),
    phone: str(raw.phone, limits.phone),
    preferredTime: str(raw.preferredTime, 40),
    note: text(raw.note, limits.note),
    consent: raw.consent === true,
    website: str(raw.website, 200),
  };
}

export function validateCallback(v: CallbackInput): FieldErrors<CallbackInput> {
  const e: FieldErrors<CallbackInput> = {};
  if (v.name.length < 2) e.name = "Enter your name.";
  if (!validPhone(v.phone)) e.phone = "Enter a valid 10-digit mobile number.";
  if (!v.consent) e.consent = "Please accept the Privacy Policy and Terms so we can call you.";
  return e;
}

export const callbackTimes = ["Any time", "Morning (9am–12pm)", "Afternoon (12–4pm)", "Evening (4–8pm)"];

/** Response shape of both lead endpoints. */
export type LeadResponse =
  | { ok: true; reference: string }
  | { ok: false; message: string; errors?: Record<string, string> };
