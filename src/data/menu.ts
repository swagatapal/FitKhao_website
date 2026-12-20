import generated from "./menu.generated.json";

/**
 * Outlet menu: dishes anyone can order one at a time, no subscription needed.
 * Regenerate with `npm run sync:menu` (pulls from the FitKhao backend).
 * Mirrors the app's active outlet menu (GET /api/adm/outlet-dish?isActive=true).
 * Ordering happens in the FitKhao app only; the website is a catalogue.
 * Meal-plan dishes (220+ bowls and wraps) are chosen by the dietitian and are
 * not part of this list.
 */
export type Diet = "veg" | "non-veg" | "egg" | "vegan";

export interface Nutrition {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
}

export interface Dish {
  id: string;
  slug: string;
  name: string;
  category: string;
  diet: Diet;
  glutenFree: boolean;
  treat: boolean;
  meals: string[];
  price: number;
  mrp: number;
  serving: number;
  nutrition: Nutrition | null;
  ingredients: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
}

export const dishes = generated.dishes as Dish[];
export const menuSyncedAt = generated.syncedAt;

export const dietLabels: Record<Diet, string> = {
  veg: "Veg",
  "non-veg": "Non-veg",
  egg: "Egg",
  vegan: "Vegan",
};

/**
 * Menu categories exactly as the FitKhao app lists them
 * (GET /api/adm/outlet-dish-category?isActive=true), limited to categories
 * that have at least one active dish. Synced by `npm run sync:menu`.
 */
export const categories: string[] = (generated as { categories?: string[] }).categories?.length
  ? (generated as { categories: string[] }).categories
  : [...new Set(dishes.map((d) => d.category))].sort();

export const getDish = (slug: string) => dishes.find((d) => d.slug === slug);

export const isHighProtein = (d: Dish) => (d.nutrition?.protein ?? 0) >= 20;
export const isLight = (d: Dish) => !!d.nutrition && d.nutrition.kcal <= 300;

/** Hand-picked dishes for the homepage. Edit the slugs to change the selection. */
const featuredSlugs = [
  "vegan-ramen-bowl-power-packed",
  "absolute-protein-salad-non-veg",
  "veg-methi-ragi-wrap-paneer",
  "rice-paper-pockets-chicken",
  "egg-chicken-ramen-bowl-lemon-ginger",
  "high-protein-vegan-salad",
  "non-veg-methi-ragi-chicken-wrap",
  "chicken-caesar-salad",
];

export const featuredDishes = featuredSlugs
  .map(getDish)
  .filter((d): d is Dish => Boolean(d));

export function relatedDishes(dish: Dish, count = 4) {
  return dishes
    .filter((d) => d.slug !== dish.slug && d.category === dish.category)
    .concat(dishes.filter((d) => d.category !== dish.category && d.diet === dish.diet))
    .slice(0, count);
}
