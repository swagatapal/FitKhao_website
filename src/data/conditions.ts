/**
 * The eleven nutrition categories live on the FitKhao platform (pitch deck, 2026).
 * Copy describes dietary support only. Never describe a plan as treating,
 * preventing or curing a condition (FSS Advertising & Claims Regulations, 2018).
 */
export interface Condition {
  id: string;
  code: string;
  name: string;
  short: string;
  group: "wellness" | "metabolic" | "women" | "intolerance" | "mind";
  summary: string;
  focus: string[];
}

export const conditions: Condition[] = [
  {
    id: "general-wellness",
    code: "GEN",
    name: "General Wellness",
    short: "Wellness",
    group: "wellness",
    summary: "Balanced everyday eating for energy, weight goals and long-term health.",
    focus: ["Balanced macros", "Portion guidance", "Weight goals"],
  },
  {
    id: "type-2-diabetes",
    code: "T2DM",
    name: "Type 2 Diabetes",
    short: "Diabetes",
    group: "metabolic",
    summary: "Meals planned around carbohydrate quality and timing, to support blood-sugar management.",
    focus: ["Carb quality", "Meal timing", "Fibre-forward"],
  },
  {
    id: "hypertension",
    code: "HTN",
    name: "Hypertension",
    short: "Blood pressure",
    group: "metabolic",
    summary: "Lower-sodium cooking and potassium-aware choices that support blood-pressure goals.",
    focus: ["Sodium-aware", "Fresh produce", "Low processed"],
  },
  {
    id: "cardiovascular",
    code: "CVD",
    name: "Cardiovascular Disease",
    short: "Heart health",
    group: "metabolic",
    summary: "Heart-conscious meals with mindful fats, fibre and portion control.",
    focus: ["Mindful fats", "High fibre", "Lean protein"],
  },
  {
    id: "chronic-kidney-disease",
    code: "CKD",
    name: "Chronic Kidney Disease",
    short: "Kidney care",
    group: "metabolic",
    summary: "Meals planned around protein, sodium, potassium and phosphorus as your dietitian advises.",
    focus: ["Protein-measured", "Mineral-aware", "Fluid guidance"],
  },
  {
    id: "pregnancy",
    code: "P-1, 2, 3",
    name: "Pregnancy",
    short: "Pregnancy",
    group: "women",
    summary: "Nutrition for every trimester, adjusted as your needs change.",
    focus: ["All trimesters", "Iron & folate", "Steady energy"],
  },
  {
    id: "lactation",
    code: "L-1, 2",
    name: "Lactation",
    short: "Lactation",
    group: "women",
    summary: "Nourishing meals for new mothers through both stages of lactation.",
    focus: ["Stage 1 & 2", "Hydration", "Recovery"],
  },
  {
    id: "gluten-free",
    code: "GF",
    name: "Gluten-Free",
    short: "Gluten-free",
    group: "intolerance",
    summary: "Gluten-free meals for celiac disease or gluten intolerance, with millet and rice-based breads.",
    focus: ["Celiac-friendly", "Millet breads", "No wheat"],
  },
  {
    id: "lactose-free",
    code: "LF",
    name: "Lactose-Free",
    short: "Lactose-free",
    group: "intolerance",
    summary: "Dairy-free meals for lactose intolerance that still meet your protein needs.",
    focus: ["No dairy", "Plant protein", "Calcium-aware"],
  },
  {
    id: "endometriosis",
    code: "ENDO",
    name: "Endometriosis",
    short: "Endometriosis",
    group: "women",
    summary: "Women's-health nutrition with whole foods and anti-inflammatory ingredients.",
    focus: ["Whole foods", "Omega-rich", "Fibre"],
  },
  {
    id: "anxiety",
    code: "ANX",
    name: "Anxiety",
    short: "Mind & mood",
    group: "mind",
    summary: "Regular, balanced meals that support steady energy and a calmer routine.",
    focus: ["Steady energy", "Regular meals", "Gut-friendly"],
  },
];

export const getCondition = (id: string) => conditions.find((c) => c.id === id);
