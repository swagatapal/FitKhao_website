"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Briefcase, CheckCircle2, Store, UserRound } from "lucide-react";
import { ConsentCheckbox, Field, Honeypot, PhoneInput, SubmitButton } from "@/components/ui/form";
import {
  enquiryCategories,
  isBusiness,
  limits,
  normaliseEnquiry,
  validateEnquiry,
  type EnquiryCategory,
  type EnquiryInput,
  type FieldErrors,
  type LeadResponse,
} from "@/lib/leads";
import { cn } from "@/lib/format";

const icons = { customer: UserRound, investor: Briefcase, franchisee: Store } as const;

const empty = { fullName: "", company: "", email: "", phone: "", subject: "", message: "", website: "" };

/** `?type=investor|franchisee|customer` preselects the category (used by footer links). */
export function EnquiryForm() {
  const type = useSearchParams().get("type");
  const [category, setCategory] = useState<EnquiryCategory>(
    enquiryCategories.find((c) => c.id === type)?.id ?? "customer",
  );
  const [form, setForm] = useState(empty);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FieldErrors<EnquiryInput>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [reference, setReference] = useState<string | null>(null);

  const set = (k: keyof typeof empty) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k as keyof EnquiryInput]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const input = normaliseEnquiry({ ...form, category, consent });
    const errs = validateEnquiry(input);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`enq-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    setServerMessage("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, category, consent }),
      });
      const json = (await res.json()) as LeadResponse;
      if (json.ok) {
        setReference(json.reference);
        setStatus("idle");
        return;
      }
      setErrors((json.errors ?? {}) as FieldErrors<EnquiryInput>);
      setServerMessage(json.message);
      setStatus("error");
    } catch {
      setServerMessage("We couldn't reach FitKhao. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (reference) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[32px] bg-white p-8 text-center shadow-soft sm:p-12"
        role="status"
      >
        <CheckCircle2 className="mx-auto size-14 text-brand-500" aria-hidden />
        <h3 className="mt-5 font-display text-2xl font-bold">Thanks, we&apos;ve got your message.</h3>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">
          Our team will reply to <b className="text-ink">{form.email.trim().toLowerCase()}</b>, usually within two working days.
          Your reference is <b className="text-ink">{reference}</b>.
        </p>
        <button
          type="button"
          onClick={() => {
            setReference(null);
            setForm(empty);
            setConsent(false);
          }}
          className="mt-8 text-sm font-semibold text-brand-700 hover:underline"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  const business = isBusiness(category);

  return (
    <form onSubmit={submit} noValidate className="relative space-y-6 rounded-[32px] bg-white p-6 shadow-soft sm:p-10">
      <fieldset>
        <legend className="mb-3 text-sm font-semibold">I am a…</legend>
        <div role="radiogroup" className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {enquiryCategories.map((c) => {
            const Icon = icons[c.id];
            const selected = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setCategory(c.id)}
                className={cn(
                  "flex items-start gap-3 rounded-2xl border p-4 text-left transition",
                  selected ? "border-brand-500 bg-brand-50 ring-4 ring-brand-500/10" : "border-line bg-white hover:border-ink/25",
                )}
              >
                <span
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-xl",
                    selected ? "bg-brand-500 text-white" : "bg-brand-100 text-brand-700",
                  )}
                >
                  <Icon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-semibold">{c.label}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-ink-mute">{c.hint}</span>
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="enq-fullName" label="Full name" error={errors.fullName}>
          <input
            id="enq-fullName"
            className="field"
            autoComplete="name"
            maxLength={limits.name}
            value={form.fullName}
            onChange={(e) => set("fullName")(e.target.value)}
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "enq-fullName-err" : undefined}
          />
        </Field>
        {business ? (
          <Field id="enq-company" label="Company" optional hint="If you're writing on behalf of a company or firm.">
            <input
              id="enq-company"
              className="field"
              autoComplete="organization"
              maxLength={limits.company}
              value={form.company}
              onChange={(e) => set("company")(e.target.value)}
            />
          </Field>
        ) : (
          <Field id="enq-phone" label="Mobile number" optional error={errors.phone}>
            <PhoneInput id="enq-phone" value={form.phone} onChange={set("phone")} invalid={!!errors.phone} />
          </Field>
        )}
        <Field id="enq-email" label="Contact email" error={errors.email} hint="We'll reply to this address.">
          <input
            id="enq-email"
            type="email"
            className="field"
            autoComplete="email"
            inputMode="email"
            maxLength={limits.email}
            value={form.email}
            onChange={(e) => set("email")(e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "enq-email-err" : undefined}
          />
        </Field>
        {business && (
          <Field id="enq-phone" label="Mobile number" optional error={errors.phone}>
            <PhoneInput id="enq-phone" value={form.phone} onChange={set("phone")} invalid={!!errors.phone} />
          </Field>
        )}
        <div className={business ? "sm:col-span-2" : ""}>
          <Field id="enq-subject" label="Subject" error={errors.subject}>
            <input
              id="enq-subject"
              className="field"
              maxLength={limits.subject}
              value={form.subject}
              onChange={(e) => set("subject")(e.target.value)}
              aria-invalid={!!errors.subject}
              aria-describedby={errors.subject ? "enq-subject-err" : undefined}
            />
          </Field>
        </div>
      </div>

      <Field id="enq-message" label="Message" error={errors.message} hint={`${form.message.length}/${limits.message}`}>
        <textarea
          id="enq-message"
          rows={6}
          className="field resize-y"
          maxLength={limits.message}
          value={form.message}
          onChange={(e) => set("message")(e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "enq-message-err" : undefined}
        />
      </Field>

      <ConsentCheckbox
        id="enq-consent"
        checked={consent}
        onChange={(v) => {
          setConsent(v);
          if (v) setErrors((e) => ({ ...e, consent: undefined }));
        }}
        error={errors.consent}
        purpose="to reply to this message"
      />

      <Honeypot value={form.website} onChange={set("website")} />

      {status === "error" && serverMessage && (
        <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {serverMessage}
        </p>
      )}

      <SubmitButton loading={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</SubmitButton>
    </form>
  );
}
