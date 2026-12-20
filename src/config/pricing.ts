/**
 * Shared pricing constants. Subscription plan prices are NOT here: they are
 * synced from the FitKhao app's plan list (src/data/plans.ts).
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

  // Subscription plans come from the app's live plan list: see src/data/plans.ts.
};

export function withGst(amount: number) {
  const gst = Math.round((amount * pricing.gstPercent) / 100);
  return { subtotal: amount, gst, total: amount + gst };
}
