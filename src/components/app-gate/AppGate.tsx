"use client";

/**
 * The website is a catalogue. Anything tied to a customer account (ordering
 * food, subscribing, booking a consultation, signing in) happens in the
 * FitKhao app. Call `useAppGate().prompt(action)` from any button to explain
 * that and link to the stores.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Smartphone, X } from "lucide-react";
import { AppBadges } from "@/components/layout/AppBadges";
import { cn } from "@/lib/format";

export type AppAction = "order" | "subscribe" | "consult" | "login" | "account" | "generic";

const copy: Record<AppAction, { title: string; text: string }> = {
  order: {
    title: "Order in the FitKhao app",
    text: "Ordering food, payment and delivery tracking are available in the FitKhao app. Download it to place your order.",
  },
  subscribe: {
    title: "Subscribe in the FitKhao app",
    text: "Meal plan subscriptions, your diet chart and daily delivery slots are managed in the FitKhao app. Download it to start your plan.",
  },
  consult: {
    title: "Book in the FitKhao app",
    text: "Consultations are booked, paid for and joined in the FitKhao app. Download it to pick a dietitian and a time.",
  },
  login: {
    title: "Sign in on the FitKhao app",
    text: "Your FitKhao account lives in the app: orders, plan, consultations and reports. Download it and sign in with your mobile number.",
  },
  account: {
    title: "Your account is in the app",
    text: "Orders, subscriptions, wallet and consultations are available in the FitKhao app.",
  },
  generic: {
    title: "Continue in the FitKhao app",
    text: "This is available in the FitKhao app. Download it to continue.",
  },
};

const Ctx = createContext<{ prompt: (action?: AppAction) => void } | null>(null);

export function AppGateProvider({ children }: { children: ReactNode }) {
  const [action, setAction] = useState<AppAction | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const prompt = useCallback((a: AppAction = "generic") => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setAction(a);
  }, []);
  const close = useCallback(() => {
    setAction(null);
    returnFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!action) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [action, close]);

  const value = useMemo(() => ({ prompt }), [prompt]);
  const c = action ? copy[action] : null;

  return (
    <Ctx.Provider value={value}>
      {children}
      <AnimatePresence>
        {c && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-end justify-center bg-brand-950/50 p-3 backdrop-blur-sm sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="app-gate-title"
              aria-describedby="app-gate-text"
              className="relative w-full max-w-md rounded-[32px] bg-white p-7 shadow-float sm:p-9"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-4 top-4 grid size-10 place-items-center rounded-full text-ink-mute hover:bg-ink/5 hover:text-ink"
              >
                <X className="size-5" aria-hidden />
              </button>
              <span className="grid size-14 place-items-center rounded-2xl bg-brand-100 text-brand-700">
                <Smartphone className="size-6" aria-hidden />
              </span>
              <h2 id="app-gate-title" className="mt-6 font-display text-2xl font-bold tracking-tight">
                {c.title}
              </h2>
              <p id="app-gate-text" className="mt-3 leading-relaxed text-ink-soft">
                {c.text}
              </p>
              <AppBadges className="mt-7" />
              <p className="mt-6 text-sm text-ink-mute">
                Need help first?{" "}
                <Link href="/support" onClick={() => setAction(null)} className="font-semibold text-brand-700 hover:underline">
                  Request a call back
                </Link>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

export function useAppGate() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAppGate must be used inside <AppGateProvider>");
  return ctx;
}

/** A button that, instead of acting on the web, sends the visitor to the app. */
export function AppOnlyButton({
  action,
  className,
  children,
  "aria-label": ariaLabel,
}: {
  action: AppAction;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}) {
  const { prompt } = useAppGate();
  return (
    <button type="button" onClick={() => prompt(action)} aria-label={ariaLabel} className={cn(className)}>
      {children}
    </button>
  );
}
