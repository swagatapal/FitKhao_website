"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import { sendOtp } from "@/lib/services";
import { IntegrationNotice } from "@/components/ui/misc";
import { AppBadges } from "@/components/layout/AppBadges";
import { Field, PhoneInput, validPhone } from "@/components/booking/shared";

export function LoginForm() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "not-connected" | "error">("idle");
  const [otp, setOtp] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!validPhone(phone)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    setError("");
    setStatus("sending");
    const res = await sendOtp(phone);
    if (res.status === "ok") setStatus("sent");
    else if (res.status === "not-connected") setStatus("not-connected");
    else {
      setStatus("error");
      setError(res.message);
    }
  }

  if (status === "sent") {
    return (
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <p className="text-ink-soft">Enter the 6-digit code sent to +91 {phone}.</p>
        <Field id="otp" label="One-time password">
          <input id="otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} className="field text-center font-display text-2xl tracking-[0.5em]" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} />
        </Field>
        <button type="submit" disabled={otp.length !== 6} className="h-14 w-full rounded-full bg-brand-500 font-semibold text-white disabled:opacity-40">
          Verify and continue
        </button>
      </form>
    );
  }

  return (
    <div>
      <form onSubmit={submit} noValidate className="space-y-5">
        <Field id="login-phone" label="Mobile number" error={error}>
          <PhoneInput id="login-phone" value={phone} onChange={setPhone} invalid={!!error} />
        </Field>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-brand-500 font-semibold text-white transition hover:bg-brand-600 disabled:opacity-60"
        >
          {status === "sending" ? <Loader2 className="size-5 animate-spin" aria-hidden /> : null}
          {status === "sending" ? "Sending code…" : "Send OTP"}
        </button>
        <p className="text-center text-xs text-ink-mute">
          New to FitKhao? The same step creates your account.
        </p>
      </form>

      {status === "not-connected" && (
        <div className="mt-6 space-y-4">
          <IntegrationNotice>
            Website sign-in isn&apos;t connected to FitKhao accounts yet, so <b>no code was sent.</b> Sign in on the
            FitKhao app, or preview the account area below.
          </IntegrationNotice>
          <AppBadges />
          <Link href="/account" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline">
            Preview the account dashboard <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      )}
    </div>
  );
}
