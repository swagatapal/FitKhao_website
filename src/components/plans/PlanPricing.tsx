import { Check, Smartphone } from "lucide-react";
import { AppOnlyButton } from "@/components/app-gate/AppGate";
import { plans, perMeal, planFeatures, lengthLabel, bestValueCode } from "@/data/plans";
import { formatINR, cn } from "@/lib/format";

/** The FitKhao app's active subscription plans. Subscribing happens in the app. */
export function PlanPricing() {
  if (!plans.length) {
    return (
      <p className="rounded-[28px] border border-line bg-white p-8 text-ink-soft">
        Plans are being updated. Open the FitKhao app to see today&apos;s plans.
      </p>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((p) => {
          const highlight = p.suggested || p.code === bestValueCode;
          const gst = Math.round((p.price * p.gstPercent) / 100);
          const pm = perMeal(p);
          // The first custom feature is a generic tagline; the rest describe the food.
          const extras = p.customFeatures.filter((f) => !/^fitkhao kick-start/i.test(f));
          return (
            <div
              key={p.code}
              className={cn(
                "relative flex flex-col rounded-[28px] p-6 sm:rounded-[32px] sm:p-8",
                highlight ? "bg-brand-900 text-white shadow-float" : "border border-line bg-white",
              )}
            >
              {highlight && (
                <span className="absolute -top-3 left-8 rounded-full bg-saffron px-3 py-1 text-xs font-bold text-brand-950">
                  {p.suggested ? "Recommended" : "Best value"}
                </span>
              )}
              <p className={cn("text-sm font-semibold uppercase tracking-wide", highlight ? "text-brand-300" : "text-brand-600")}>
                {lengthLabel(p)}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold">{p.name}</h3>
              {p.description && <p className={cn("mt-2 text-[15px]", highlight ? "text-white/70" : "text-ink-mute")}>{p.description}</p>}

              <div className="mt-7 flex items-baseline gap-2">
                <span className="font-display text-[44px] font-extrabold tracking-tight tabular-nums sm:text-5xl">{formatINR(p.price)}</span>
              </div>
              <p className={cn("mt-2 text-sm", highlight ? "text-white/60" : "text-ink-mute")}>
                {pm !== null && <>≈ {formatINR(pm)} per meal · </>}
                {p.gstPercent > 0 && <>+ {formatINR(gst)} GST</>}
              </p>

              <ul className="mt-7 space-y-3 text-[15px]">
                {[...planFeatures(p), ...extras].map((inc) => (
                  <li key={inc} className="flex gap-3">
                    <span
                      className={cn(
                        "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                        highlight ? "bg-brand-500" : "bg-brand-100 text-brand-700",
                      )}
                    >
                      <Check className="size-3" strokeWidth={3} aria-hidden />
                    </span>
                    {inc}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-10">
                <AppOnlyButton
                  action="subscribe"
                  aria-label={`Subscribe to ${p.name} in the FitKhao app`}
                  className={cn(
                    "inline-flex h-14 w-full items-center justify-center gap-2 rounded-full font-semibold transition active:scale-[0.98]",
                    highlight ? "bg-brand-500 text-white hover:bg-brand-400" : "bg-ink text-white hover:bg-brand-800",
                  )}
                >
                  <Smartphone className="size-4" aria-hidden />
                  Subscribe in the app
                </AppOnlyButton>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-6 text-sm text-ink-mute">
        Prices are before GST, exactly as listed in the FitKhao app. Plans are bought and managed in the app, where you also
        pick your delivery slots.
      </p>
    </div>
  );
}
