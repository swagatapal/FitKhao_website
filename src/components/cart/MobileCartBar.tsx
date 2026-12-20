"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/store/cart";
import { formatINR } from "@/lib/format";

/** Phones only: a bottom bar on food pages once something is in the cart. */
export function MobileCartBar() {
  const pathname = usePathname();
  const { count, subtotal, ready, isOpen, open } = useCart();
  const show = ready && count > 0 && !isOpen && pathname.startsWith("/menu");

  return (
    <>
    {/* spacer so the bar never covers the end of the footer */}
    {show && <div aria-hidden className="h-20 bg-brand-950 sm:hidden" />}
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 34 }}
          className="fixed inset-x-3 bottom-3 z-40 sm:hidden"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <button
            type="button"
            onClick={open}
            className="flex h-14 w-full items-center justify-between gap-3 rounded-full bg-ink pl-5 pr-2 text-left text-white shadow-float"
          >
            <span className="inline-flex min-w-0 items-center gap-2.5 text-sm">
              <ShoppingBag className="size-4 shrink-0 text-brand-300" aria-hidden />
              <span className="truncate">
                <b className="font-semibold">
                  {count} item{count > 1 ? "s" : ""}
                </b>
                <span className="text-white/70"> · {formatINR(subtotal)}</span>
              </span>
            </span>
            <span className="inline-flex h-10 shrink-0 items-center rounded-full bg-brand-500 px-5 text-sm font-semibold">View cart</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
