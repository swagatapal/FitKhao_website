"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { PhoneCall } from "lucide-react";
import { ConsentCheckbox, Field, Honeypot, PhoneInput, SubmitButton } from "@/components/ui/form";
import {
  callbackTimes,
  limits,
  normaliseCallback,
  validateCallback,
  type CallbackInput,
  type FieldErrors,
  type LeadResponse,
} from "@/lib/leads";
import { cn } from "@/lib/format";

const empty = { name: "", phone: "", preferredTime: callbackTimes[0], note: "", website: "" };

/** Website version of the app's "Request a call back". */
export function CallbackForm({ className }: { className?: string }) {
  const [form, setForm] = useState(empty);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FieldErrors<CallbackInput>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [reference, setReference] = useState<string | null>(null);

  const set = (k: keyof typeof empty) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k as keyof CallbackInput]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const errs = validateCallback(normaliseCallback({ ...form, consent }));
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`cb-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    setServerMessage("");
    try {
      const res = await fetch("/api/callback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, consent }),
      });
      const json = (await res.json()) as LeadResponse;
      if (json.ok) {
        setReference(json.reference);
        setStatus("idle");
        return;
      }
      setErrors((json.errors ?? {}) as FieldErrors<CallbackInput>);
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
        role="status"
        className={cn("rounded-[28px] bg-white p-8 text-center shadow-soft", className)}
      >
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand-100 text-brand-700">
          <PhoneCall className="size-6" aria-hidden />
        </span>
        <h3 className="mt-5 font-display text-xl font-bold">Thanks! Our team will call you back shortly.</h3>
        <p className="mt-2 text-sm text-ink-soft">
          We&apos;ll call +91 {form.phone}. Reference <b className="text-ink">{reference}</b>.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={cn("relative space-y-5 rounded-[28px] bg-white p-6 shadow-soft sm:p-8", className)}>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="cb-name" label="Your name" error={errors.name}>
          <input
            id="cb-name"
            className="field"
            autoComplete="name"
            maxLength={limits.name}
            value={form.name}
            onChange={(e) => set("name")(e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "cb-name-err" : undefined}
          />
        </Field>
        <Field id="cb-phone" label="Mobile number" error={errors.phone}>
          <PhoneInput id="cb-phone" value={form.phone} onChange={set("phone")} invalid={!!errors.phone} />
        </Field>
      </div>
      <Field id="cb-time" label="Best time to call">
        <select id="cb-time" className="field" value={form.preferredTime} onChange={(e) => set("preferredTime")(e.target.value)}>
          {callbackTimes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>
      <Field id="cb-note" label="What can we help with?" optional>
        <textarea
          id="cb-note"
          rows={3}
          className="field resize-y"
          maxLength={limits.note}
          value={form.note}
          onChange={(e) => set("note")(e.target.value)}
        />
      </Field>
      <ConsentCheckbox
        id="cb-consent"
        checked={consent}
        onChange={(v) => {
          setConsent(v);
          if (v) setErrors((e) => ({ ...e, consent: undefined }));
        }}
        error={errors.consent}
        purpose="to call me back"
      />
      <Honeypot value={form.website} onChange={set("website")} />
      {status === "error" && serverMessage && (
        <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {serverMessage}
        </p>
      )}
      <SubmitButton loading={status === "sending"}>{status === "sending" ? "Sending…" : "Request a call back"}</SubmitButton>
    </form>
  );
}
