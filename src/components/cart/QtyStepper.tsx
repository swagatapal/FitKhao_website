"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/format";

export function QtyStepper({
  value,
  onChange,
  label,
  size = "md",
  tone = "light",
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  size?: "sm" | "md";
  tone?: "light" | "brand";
}) {
  const btn = cn(
    "grid place-items-center rounded-full transition disabled:opacity-40",
    size === "sm" ? "size-10 sm:size-9" : "size-11 sm:size-10",
    tone === "brand" ? "hover:bg-white/15" : "hover:bg-ink/5",
  );
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full",
        tone === "brand" ? "bg-brand-500 text-white" : "border border-line bg-white",
      )}
    >
      <button type="button" className={btn} onClick={() => onChange(value - 1)} aria-label={`Remove one ${label}`}>
        <Minus className="size-3.5" aria-hidden />
      </button>
      <span className={cn("text-center font-semibold tabular-nums", size === "sm" ? "w-6 text-sm" : "w-8")} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={btn}
        onClick={() => onChange(value + 1)}
        disabled={value >= 20}
        aria-label={`Add one more ${label}`}
      >
        <Plus className="size-3.5" aria-hidden />
      </button>
    </div>
  );
}
