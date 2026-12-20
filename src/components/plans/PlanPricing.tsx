"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, MapPin } from "lucide-react";
import { pricing, planPrice, perMeal, serviceAreas, withGst, defaultArea, type AreaId } from "@/config/pricing";
import { formatINR, cn } from "@/lib/format";

export const CHOOSE_PLAN_EVENT = "fitkhao:choose-plan";
export type ChoosePlanDetail = { planId: string; area: AreaId };

export function PlanPricing() {
  const [area, setArea] = useState<AreaId>(defaultArea);
  const current = serviceAreas.find((a) => a.id === area)!;

  return (
    <div>
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-center gap-2 text-sm text-ink-soft">
          <MapPin className="size-4 text-brand-600" aria-hidden />
          Prices for your area
        </div>
        <div role="radiogroup" aria-label="Service area" className="grid w-full grid-cols-2 gap-1 rounded-3xl bg-white p-1 ring-1 ring-line sm:flex sm:w-auto sm:max-w-full sm:rounded-full">
          {serviceAreas.map((a) => (
            <button
              key={a.id}
              type="button"
              role="radio"
              aria-checked={area === a.id}
              onClick={() => setArea(a.id)}
              className={cn(
                "relative min-h-11 shrink-0 rounded-full px-3 py-2 text-[13px] font-medium leading-tight transition-colors sm:min-h-0 sm:px-4 sm:text-sm",
                area === a.id ? "text-white" : "text-ink-soft hover:text-ink",
              )}
            >
              {area === a.id && (
                <motion.span layoutId="area-pill" className="absolute inset-0 -z-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              <span className="relative">{a.name.split(" &")[0]}</span>
            </button>
          ))}
        </div>
      </div>
      {current.status === "coming-soon" && (
        <p className="mt-4 rounded-2xl bg-[#fdf6e8] px-4 py-3 text-sm text-[#7a5212]">
          {current.name} is coming soon. You can register interest now and we&apos;ll contact you when deliveries start.
          {current.note && <> {current.note} at launch.</>}
        </p>
      )}

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {pricing.plans.map((p) => {
          const price = planPrice(p, area);
          const { gst, total } = withGst(price);
          return (
            <div
              key={p.id}
              className={cn(
                "relative flex flex-col rounded-[28px] p-6 sm:rounded-[32px] sm:p-8",
                p.highlight ? "bg-brand-900 text-white shadow-float" : "border border-line bg-white",
              )}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-8 rounded-full bg-saffron px-3 py-1 text-xs font-bold text-brand-950">
                  Most complete
                </span>
              )}
              <p className={cn("text-sm font-semibold", p.highlight ? "text-brand-300" : "text-brand-600")}>{p.days}-day plan</p>
              <h3 className="mt-1 font-display text-2xl font-bold">{p.name}</h3>
              <p className={cn("mt-2 text-[15px]", p.highlight ? "text-white/70" : "text-ink-mute")}>{p.tagline}</p>

              <div className="mt-8 flex items-baseline gap-2">
                <motion.span key={price} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="font-display text-[44px] font-extrabold tracking-tight tabular-nums sm:text-5xl">
                  {formatINR(price)}
                </motion.span>
              </div>
              <p className={cn("mt-2 text-sm", p.highlight ? "text-white/60" : "text-ink-mute")}>
                ≈ {formatINR(perMeal(p, area))} a meal · + {formatINR(gst)} GST ({formatINR(total)} total)
              </p>

              <ul className="mt-8 space-y-3 text-[15px]">
                {p.includes.map((inc) => (
                  <li key={inc} className="flex gap-3">
                    <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full", p.highlight ? "bg-brand-500" : "bg-brand-100 text-brand-700")}>
                      <Check className="size-3" strokeWidth={3} aria-hidden />
                    </span>
                    {inc}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-10">
                <button
                  type="button"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent<ChoosePlanDetail>(CHOOSE_PLAN_EVENT, { detail: { planId: p.id, area } }),
                    );
                    document.getElementById("finder")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={cn(
                    "h-14 w-full rounded-full font-semibold transition active:scale-[0.98]",
                    p.highlight ? "bg-brand-500 text-white hover:bg-brand-400" : "bg-ink text-white hover:bg-brand-800",
                  )}
                >
                  Choose {p.days} days
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-6 text-sm text-ink-mute">
        Prices are before {pricing.gstPercent}% GST. Every plan starts with a dietitian consultation and a diet chart. Delivery charges, if any for your
        address, are shown before payment.
      </p>
    </div>
  );
}
