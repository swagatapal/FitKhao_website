"use client";

import { Plus, Smartphone } from "lucide-react";
import { useAppGate } from "@/components/app-gate/AppGate";
import { cn } from "@/lib/format";

/** Ordering happens in the FitKhao app. This button explains that and links to the stores. */
export function OrderInApp({
  name,
  variant = "compact",
  className,
}: {
  name: string;
  variant?: "compact" | "full";
  className?: string;
}) {
  const { prompt } = useAppGate();
  return (
    <button
      type="button"
      onClick={() => prompt("order")}
      aria-label={`Order ${name} in the FitKhao app`}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-full font-semibold transition-all duration-300 active:scale-95",
        variant === "full"
          ? "h-14 bg-brand-500 px-8 text-white shadow-[0_8px_24px_-8px_rgb(87_156_69/0.7)] hover:bg-brand-600"
          : "h-10 border border-brand-500/40 sm:h-9 bg-brand-50 px-3.5 text-sm text-brand-700 hover:bg-brand-500 hover:text-white",
        className,
      )}
    >
      {variant === "full" ? <Smartphone className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
      {variant === "full" ? "Order in the app" : "Add"}
    </button>
  );
}
