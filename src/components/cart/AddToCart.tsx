"use client";

import { Plus } from "lucide-react";
import { useCart } from "@/store/cart";
import { cn } from "@/lib/format";
import { QtyStepper } from "./QtyStepper";

export function AddToCart({
  slug,
  name,
  variant = "compact",
  className,
}: {
  slug: string;
  name: string;
  variant?: "compact" | "full";
  className?: string;
}) {
  const { qtyOf, add, setQty, ready } = useCart();
  const qty = ready ? qtyOf(slug) : 0;

  if (qty > 0) {
    return (
      <div className={className}>
        <QtyStepper value={qty} onChange={(n) => setQty(slug, n)} label={name} tone="brand" size={variant === "full" ? "md" : "sm"} />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => add(slug)}
      aria-label={`Add ${name} to cart`}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-full font-semibold transition-all duration-300 active:scale-95",
        variant === "full"
          ? "h-14 bg-brand-500 px-8 text-white shadow-[0_8px_24px_-8px_rgb(87_156_69/0.7)] hover:bg-brand-600"
          : "h-10 border border-brand-500/40 sm:h-9 bg-brand-50 px-3.5 text-sm text-brand-700 hover:bg-brand-500 hover:text-white",
        className,
      )}
    >
      <Plus className="size-4" aria-hidden />
      {variant === "full" ? "Add to cart" : "Add"}
    </button>
  );
}
