/**
 * Diagnostic test catalogue for the website.
 *
 * TODO(content): replace with the live catalogue from the pathology service
 * (`GET /api/pathology/tests`, which needs a signed-in user today). Prices below
 * are INDICATIVE placeholders: the final price depends on the partner lab and is
 * confirmed before payment. The UI labels them as such while `pricesIndicative`
 * is true.
 */
export const pricesIndicative = true;

export type TestCategory =
  | "Diabetes"
  | "Heart"
  | "Kidney"
  | "Liver"
  | "Thyroid"
  | "Vitamins"
  | "General"
  | "Women's health";

export interface DiagnosticTest {
  id: string;
  name: string;
  short?: string;
  category: TestCategory;
  sample: "Blood" | "Urine" | "Blood & urine";
  fasting: boolean;
  reportHours: number;
  homeCollection: boolean;
  price: number;
  parameters: string[];
  about: string;
  popular?: boolean;
}

export const testCategories: TestCategory[] = [
  "Diabetes",
  "Heart",
  "Kidney",
  "Liver",
  "Thyroid",
  "Vitamins",
  "General",
  "Women's health",
];

export const diagnosticTests: DiagnosticTest[] = [
  {
    id: "hba1c",
    name: "HbA1c (Glycated Haemoglobin)",
    short: "HbA1c",
    category: "Diabetes",
    sample: "Blood",
    fasting: false,
    reportHours: 24,
    homeCollection: true,
    price: 450,
    parameters: ["HbA1c", "Estimated average glucose"],
    about: "Shows your average blood sugar over roughly the last three months.",
    popular: true,
  },
  {
    id: "fbs-ppbs",
    name: "Fasting & Post-meal Blood Sugar",
    short: "FBS + PPBS",
    category: "Diabetes",
    sample: "Blood",
    fasting: true,
    reportHours: 12,
    homeCollection: true,
    price: 180,
    parameters: ["Fasting glucose", "Post-prandial glucose"],
    about: "Measures blood sugar before and two hours after a meal.",
  },
  {
    id: "lipid-profile",
    name: "Lipid Profile",
    category: "Heart",
    sample: "Blood",
    fasting: true,
    reportHours: 24,
    homeCollection: true,
    price: 600,
    parameters: ["Total cholesterol", "HDL", "LDL", "VLDL", "Triglycerides", "Ratios"],
    about: "Checks the fats in your blood, useful for heart-health and diet planning.",
    popular: true,
  },
  {
    id: "kft",
    name: "Kidney Function Test",
    short: "KFT",
    category: "Kidney",
    sample: "Blood",
    fasting: false,
    reportHours: 24,
    homeCollection: true,
    price: 650,
    parameters: ["Urea", "Creatinine", "Uric acid", "BUN", "Sodium", "Potassium", "Chloride"],
    about: "Measures how well your kidneys filter waste and balance minerals.",
    popular: true,
  },
  {
    id: "urine-acr",
    name: "Urine Albumin / Creatinine Ratio",
    short: "Urine ACR",
    category: "Kidney",
    sample: "Urine",
    fasting: false,
    reportHours: 24,
    homeCollection: true,
    price: 550,
    parameters: ["Microalbumin", "Urine creatinine", "ACR"],
    about: "An early check for protein in urine, often advised alongside diabetes care.",
  },
  {
    id: "lft",
    name: "Liver Function Test",
    short: "LFT",
    category: "Liver",
    sample: "Blood",
    fasting: false,
    reportHours: 24,
    homeCollection: true,
    price: 650,
    parameters: ["Bilirubin", "SGOT", "SGPT", "ALP", "Total protein", "Albumin", "Globulin"],
    about: "Looks at liver enzymes and proteins.",
  },
  {
    id: "thyroid-profile",
    name: "Thyroid Profile (T3, T4, TSH)",
    short: "Thyroid",
    category: "Thyroid",
    sample: "Blood",
    fasting: false,
    reportHours: 24,
    homeCollection: true,
    price: 500,
    parameters: ["T3", "T4", "TSH"],
    about: "Checks thyroid hormone levels, which affect metabolism and energy.",
    popular: true,
  },
  {
    id: "vitamin-d",
    name: "Vitamin D (25-OH)",
    category: "Vitamins",
    sample: "Blood",
    fasting: false,
    reportHours: 48,
    homeCollection: true,
    price: 1200,
    parameters: ["25-hydroxy vitamin D"],
    about: "Measures vitamin D, important for bones, muscles and immunity.",
  },
  {
    id: "vitamin-b12",
    name: "Vitamin B12",
    category: "Vitamins",
    sample: "Blood",
    fasting: false,
    reportHours: 48,
    homeCollection: true,
    price: 900,
    parameters: ["Cyanocobalamin"],
    about: "Checks B12 levels, often low in vegetarian diets.",
  },
  {
    id: "cbc",
    name: "Complete Blood Count",
    short: "CBC",
    category: "General",
    sample: "Blood",
    fasting: false,
    reportHours: 12,
    homeCollection: true,
    price: 350,
    parameters: ["Haemoglobin", "RBC", "WBC", "Platelets", "Differential count", "Indices"],
    about: "A broad look at your blood cells, including haemoglobin for anaemia.",
  },
  {
    id: "iron-studies",
    name: "Iron Studies",
    category: "Women's health",
    sample: "Blood",
    fasting: true,
    reportHours: 24,
    homeCollection: true,
    price: 800,
    parameters: ["Serum iron", "TIBC", "Transferrin saturation", "Ferritin"],
    about: "Checks iron stores, useful in pregnancy, lactation and fatigue.",
  },
  {
    id: "urine-routine",
    name: "Urine Routine & Microscopy",
    short: "Urine R/M",
    category: "General",
    sample: "Urine",
    fasting: false,
    reportHours: 12,
    homeCollection: true,
    price: 200,
    parameters: ["Physical", "Chemical", "Microscopic examination"],
    about: "A routine urine check.",
  },
  {
    id: "wellness-basic",
    name: "Nutrition Baseline Package",
    category: "General",
    sample: "Blood & urine",
    fasting: true,
    reportHours: 48,
    homeCollection: true,
    price: 1999,
    parameters: ["CBC", "HbA1c", "Lipid profile", "KFT", "LFT", "TSH", "Urine routine"],
    about: "A starting set of reports your dietitian can use to build your diet chart.",
    popular: true,
  },
];

/** Collection slots offered for home sample collection. */
export const collectionSlots = [
  "6:30 – 8:00 AM",
  "8:00 – 9:30 AM",
  "9:30 – 11:00 AM",
  "11:00 AM – 12:30 PM",
  "4:00 – 5:30 PM",
];
