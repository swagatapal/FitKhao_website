import generated from "./plans.generated.json";

/**
 * Active subscription plans, exactly as the FitKhao app lists them
 * (GET /api/adm/subscription-plan, isActive only, cheapest first).
 * Regenerate with `npm run sync:menu`. Subscribing happens in the app only.
 */
export interface SubscriptionPlan {
  code: string;
  name: string;
  description: string;
  price: number;
  discountPrice: number;
  consultationFee: number;
  gstPercent: number;
  days: number;
  mealsPerDay: number;
  consultations: number;
  suggested: boolean;
  dietChart: boolean;
  freeDelivery: boolean;
  snacks: boolean;
  remedy: boolean;
  outletDiscountPercent: number;
  serviceStartAfterDays: number | null;
  customFeatures: string[];
}

export const plans = generated.plans as SubscriptionPlan[];
export const plansSyncedAt = generated.syncedAt;

/** Rough per-meal price, as the app shows it ("≈ ₹83 per meal"). */
export function perMeal(p: SubscriptionPlan): number | null {
  const meals = p.days * p.mealsPerDay;
  return p.price > 0 && meals > 0 ? Math.round(p.price / meals) : null;
}

/** The app's "Best value" flag: lowest price per meal. */
export const bestValueCode = plans.reduce<{ code: string | null; pm: number }>(
  (best, p) => {
    const pm = perMeal(p);
    return pm !== null && pm < best.pm ? { code: p.code, pm } : best;
  },
  { code: null, pm: Infinity },
).code;

/** Plan length as the app badges it: "7 days", "1 month". */
export function lengthLabel(p: SubscriptionPlan) {
  if (p.days >= 28 && p.days % 30 <= 2) {
    const m = Math.round(p.days / 30);
    return m === 1 ? "1 month" : `${m} months`;
  }
  return p.days === 1 ? "1 day" : `${p.days} days`;
}

/** Customer-facing feature list built from the plan's own settings. */
export function planFeatures(p: SubscriptionPlan): string[] {
  const out: string[] = [];
  if (p.mealsPerDay) out.push(`${p.mealsPerDay} meals a day for ${p.days} days`);
  if (p.consultations)
    out.push(p.consultations === 1 ? "1 nutritionist consultation" : `${p.consultations} nutritionist consultations`);
  if (p.dietChart) out.push("Personal diet chart");
  if (p.freeDelivery) out.push("Free delivery");
  if (p.snacks) out.push("Snacks included");
  if (p.remedy) out.push("Daily remedy included");
  if (p.outletDiscountPercent) out.push(`${p.outletDiscountPercent}% off outlet food orders`);
  return out;
}

export const cheapestPlan = plans[0] ?? null;
export const longestPlanDays = Math.max(0, ...plans.map((p) => p.days));
