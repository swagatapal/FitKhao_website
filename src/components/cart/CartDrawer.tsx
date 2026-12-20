"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/store/cart";
import { formatINR } from "@/lib/format";
import { DietMark } from "@/components/ui/misc";
import { buttonClass } from "@/components/ui/Button";
import { QtyStepper } from "./QtyStepper";

export function CartDrawer() {
  const { isOpen, close, lines, subtotal, count, setQty } = useCart();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70]">
          <motion.div
            className="absolute inset-0 bg-brand-950/40 backdrop-blur-sm"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            ref={panel}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Your cart"
            className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-cream shadow-float outline-none sm:inset-y-3 sm:right-3 sm:rounded-4xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <div>
                <h2 className="font-display text-xl font-bold">Your cart</h2>
                <p className="text-sm text-ink-mute">{count ? `${count} item${count > 1 ? "s" : ""}` : "Single dishes, no subscription"}</p>
              </div>
              <button
                type="button"
                onClick={close}
                className="grid size-10 place-items-center rounded-full hover:bg-ink/5"
                aria-label="Close cart"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="mb-5 grid size-20 place-items-center rounded-full bg-brand-100 text-brand-600">
                  <ShoppingBag className="size-8" aria-hidden />
                </div>
                <h3 className="font-display text-xl font-bold">Your cart is empty</h3>
                <p className="mt-2 text-ink-mute">Order any dish on its own. No plan needed.</p>
                <Link href="/menu" onClick={close} className={buttonClass("primary", "md", "mt-6")}>
                  Explore Food
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  {lines.map(({ dish, qty, total }) => (
                    <li key={dish.slug} className="flex gap-4 py-4">
                      <Link
                        href={`/menu/${dish.slug}`}
                        onClick={close}
                        className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-brand-800"
                      >
                        <Image src={dish.image} alt={dish.name} fill sizes="80px" className="object-cover" />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start gap-2">
                          <DietMark diet={dish.diet} className="mt-0.5" />
                          <p className="line-clamp-2 text-[15px] font-semibold leading-snug">{dish.name}</p>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <QtyStepper value={qty} onChange={(q) => setQty(dish.slug, q)} label={dish.name} size="sm" />
                          <span className="font-semibold tabular-nums">{formatINR(total)}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="space-y-4 border-t border-line bg-white px-6 py-5 sm:rounded-b-4xl">
                  <div className="flex items-center justify-between">
                    <span className="text-ink-soft">Subtotal</span>
                    <span className="font-display text-xl font-bold tabular-nums">{formatINR(subtotal)}</span>
                  </div>
                  <p className="text-xs text-ink-mute">Delivery and taxes are calculated at checkout.</p>
                  <Link href="/cart" onClick={close} className={buttonClass("primary", "lg", "w-full")}>
                    Go to checkout <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
