"use client";

import { Check, CreditCard, Landmark, Loader2, Smartphone, Wallet } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/format";

export function Stepper({ steps, current, onJump }: { steps: string[]; current: number; onJump?: (i: number) => void }) {
  return (
    <div>
    <ol className="flex items-center gap-2">
      {steps.map((s, i) => (
        <li key={s} className="flex flex-1 items-center gap-2 last:flex-none">
          <button
            type="button"
            disabled={i >= current}
            onClick={() => onJump?.(i)}
            aria-current={i === current ? "step" : undefined}
            className="-m-1.5 flex items-center gap-2 p-1.5"
          >
            <span
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold transition",
                i < current && "bg-brand-500 text-white",
                i === current && "bg-ink text-white",
                i > current && "bg-line text-ink-mute",
              )}
            >
              {i < current ? <Check className="size-4" strokeWidth={3} aria-hidden /> : i + 1}
            </span>
            <span className={cn("hidden text-sm font-medium sm:block", i === current ? "text-ink" : "text-ink-mute")}>{s}</span>
          </button>
          {i < steps.length - 1 && <span className={cn("h-px flex-1", i < current ? "bg-brand-400" : "bg-line")} />}
        </li>
      ))}
    </ol>
    <p className="mt-3 text-sm text-ink-mute sm:hidden" aria-live="polite">
      Step {current + 1} of {steps.length} · <span className="font-semibold text-ink">{steps[current]}</span>
    </p>
    </div>
  );
}

export function Field({
  id,
  label,
  error,
  hint,
  children,
  optional,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-medium">
        {label}
        {optional && <span className="text-xs font-normal text-ink-mute">Optional</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-ink-mute">{hint}</p>}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function ChoiceCard({
  selected,
  onClick,
  children,
  className,
  disabled,
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "min-w-0 max-w-full rounded-2xl border text-left transition disabled:cursor-not-allowed disabled:opacity-40",
        selected ? "border-brand-500 bg-brand-50 ring-4 ring-brand-500/10" : "border-line bg-white hover:border-ink/25",
        className,
      )}
    >
      {children}
    </button>
  );
}

const payMethods = [
  { id: "upi", label: "UPI", icon: Smartphone },
  { id: "card", label: "Card", icon: CreditCard },
  { id: "netbanking", label: "Netbanking", icon: Landmark },
  { id: "wallet", label: "FitKhao wallet", icon: Wallet },
];

/** Payment UI placeholder. Connect to Razorpay checkout (see src/lib/services.ts). */
export function PaymentPlaceholder({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold">Payment method</legend>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {payMethods.map((m) => (
          <ChoiceCard key={m.id} selected={value === m.id} onClick={() => onChange(m.id)} className="flex flex-col items-start gap-2 p-3.5">
            <m.icon className="size-5 text-brand-600" aria-hidden />
            <span className="text-sm font-medium">{m.label}</span>
          </ChoiceCard>
        ))}
      </div>
      <p className="mt-3 text-xs text-ink-mute">Payments will be processed securely by our payment partner. Card details are never stored by FitKhao.</p>
    </fieldset>
  );
}

export function SubmitButton({ loading, children, disabled }: { loading: boolean; children: ReactNode; disabled?: boolean }) {
  return (
    <button
      type="submit"
      disabled={loading || disabled}
      className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-8 font-semibold text-white shadow-[0_8px_24px_-8px_rgb(87_156_69/0.7)] transition hover:bg-brand-600 disabled:opacity-60"
    >
      {loading && <Loader2 className="size-5 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}

export const validPhone = (p: string) => /^[6-9]\d{9}$/.test(p.replace(/\D/g, "").slice(-10));
export const validEmail = (e: string) => !e || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

export function PhoneInput({
  id,
  value,
  onChange,
  invalid,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  invalid?: boolean;
}) {
  return (
    <div className="flex">
      <span className="grid place-items-center rounded-l-2xl border border-r-0 border-line bg-cream px-4 text-ink-mute">+91</span>
      <input
        id={id}
        className="field rounded-l-none"
        inputMode="numeric"
        autoComplete="tel-national"
        maxLength={10}
        value={value}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-err` : undefined}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
      />
    </div>
  );
}
