/**
 * All customer-facing prices live here. Components read from this file only.
 * Source: FitKhao pitch deck (2026). Prices are before GST.
 */

export type AreaId = "chandannagar" | "shapoorji" | "new-town" | "ruby";

export interface ServiceArea {
  id: AreaId;
  name: string;
  region: string;
  status: "live" | "coming-soon";
  /** Price of the 30-day plan in this area. */
  monthlyPrice: number;
  note?: string;
}

export const serviceAreas: ServiceArea[] = [
  {
    id: "chandannagar",
    name: "Chandannagar & nearby towns",
    region: "Hooghly",
    status: "live",
    monthlyPrice: 9960,
  },
  {
    id: "shapoorji",
    name: "Shapoorji Shukhobrishti",
    region: "Kolkata",
    status: "coming-soon",
    monthlyPrice: 12960,
    note: "Launch offer ₹9,960",
  },
  {
    id: "new-town",
    name: "New Town",
    region: "Kolkata",
    status: "coming-soon",
    monthlyPrice: 12960,
  },
  {
    id: "ruby",
    name: "Ruby & south-east Kolkata",
    region: "Kolkata",
    status: "coming-soon",
    monthlyPrice: 12960,
    note: "Launch offer ₹9,960",
  },
];

export const defaultArea: AreaId = "chandannagar";

export const pricing = {
  currency: "INR",
  gstPercent: 5,
  mealsPerDay: 4,
  reviewEveryDays: 15,

  consultation: {
    fee: 1000,
    // TODO(content): confirm the standard session length.
    durationMinutes: 30,
  },

  plans: [
    {
      id: "7-day",
      name: "7-Day Starter",
      days: 7,
      price: 3960 as number | "by-area",
      tagline: "A first week to feel the difference.",
      highlight: false,
      includes: [
        "Dietitian consultation",
        "Personalised diet chart",
        "4 freshly cooked meals a day",
        "28 meals delivered to your door",
      ],
    },
    {
      id: "15-day",
      name: "15-Day Reset",
      days: 15,
      price: 6950 as number | "by-area",
      tagline: "Two weeks, with a dietitian review.",
      highlight: false,
      includes: [
        "Dietitian consultation",
        "Personalised diet chart",
        "4 freshly cooked meals a day",
        "60 meals delivered to your door",
        "Dietitian plan review",
      ],
    },
    {
      id: "30-day",
      name: "30-Day Transform",
      days: 30,
      price: "by-area" as number | "by-area",
      tagline: "A full month, reviewed every 15 days.",
      highlight: true,
      includes: [
        "Dietitian consultation",
        "Personalised diet chart",
        "4 freshly cooked meals a day",
        "120 meals delivered to your door",
        "Dietitian review every 15 days",
        "Chart adjusted to your latest results",
      ],
    },
  ],
};

export type Plan = (typeof pricing.plans)[number];

export function planPrice(plan: Plan, area: AreaId = defaultArea): number {
  if (plan.price === "by-area") {
    return serviceAreas.find((a) => a.id === area)?.monthlyPrice ?? 0;
  }
  return plan.price;
}

export function perMeal(plan: Plan, area: AreaId = defaultArea): number {
  return Math.round(planPrice(plan, area) / (plan.days * pricing.mealsPerDay));
}

export function withGst(amount: number) {
  const gst = Math.round((amount * pricing.gstPercent) / 100);
  return { subtotal: amount, gst, total: amount + gst };
}

/** Lowest and highest 30-day prices across areas, for "from" copy. */
export const monthlyRange = {
  min: Math.min(...serviceAreas.map((a) => a.monthlyPrice)),
  max: Math.max(...serviceAreas.map((a) => a.monthlyPrice)),
};
