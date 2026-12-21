"use client";

import { useMemo, useState, useEffect, useDeferredValue } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X, SearchX } from "lucide-react";
import { dishes, categories, dietLabels, isHighProtein, isLight, type Diet } from "@/data/menu";
import { DishCard } from "./DishCard";
import { DietMark } from "@/components/ui/misc";
import { cn } from "@/lib/format";

type Pref = "high-protein" | "light" | "gluten-free" | "with-macros";
type Sort = "recommended" | "price-asc" | "price-desc" | "protein" | "kcal";

const prefs: { id: Pref; label: string }[] = [
  { id: "high-protein", label: "High protein (20g+)" },
  { id: "light", label: "Under 300 kcal" },
  { id: "gluten-free", label: "Gluten-free" },
  { id: "with-macros", label: "Macros listed" },
];

const diets: Diet[] = ["veg", "vegan", "egg", "non-veg"];

const sorts: { id: Sort; label: string }[] = [
  { id: "recommended", label: "Recommended" },
  { id: "protein", label: "Protein: high to low" },
  { id: "kcal", label: "Calories: low to high" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
];

const countBy = (cat: string) => dishes.filter((d) => d.category === cat).length;

export function MenuExplorer() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState<string>(params.get("category") ?? "All");
  const [diet, setDiet] = useState<Diet[]>(
    (params.get("diet")?.split(",").filter((d) => diets.includes(d as Diet)) as Diet[]) ?? [],
  );
  const [active, setActive] = useState<Pref[]>(
    (params.get("pref")?.split(",").filter((p) => prefs.some((x) => x.id === p)) as Pref[]) ?? [],
  );
  const [sort, setSort] = useState<Sort>((params.get("sort") as Sort) ?? "recommended");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const q = useDeferredValue(query.trim().toLowerCase());

  // Keep the URL in sync so filtered views can be shared and survive reloads.
  useEffect(() => {
    const sp = new URLSearchParams();
    if (query.trim()) sp.set("q", query.trim());
    if (category !== "All") sp.set("category", category);
    if (diet.length) sp.set("diet", diet.join(","));
    if (active.length) sp.set("pref", active.join(","));
    if (sort !== "recommended") sp.set("sort", sort);
    const next = sp.toString();
    if (next !== params.toString()) router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
  }, [query, category, diet, active, sort, pathname, router, params]);

  const results = useMemo(() => {
    let list = dishes.filter((d) => {
      if (category !== "All" && d.category !== category) return false;
      if (diet.length && !diet.includes(d.diet)) return false;
      if (active.includes("high-protein") && !isHighProtein(d)) return false;
      if (active.includes("light") && !isLight(d)) return false;
      if (active.includes("gluten-free") && !d.glutenFree) return false;
      if (active.includes("with-macros") && !d.nutrition) return false;
      if (q) {
        const hay = `${d.name} ${d.category} ${d.ingredients.join(" ")}`.toLowerCase();
        if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
      }
      return true;
    });
    const byNutrition = (fn: (n: NonNullable<(typeof list)[0]["nutrition"]>) => number, dir: 1 | -1) =>
      [...list].sort((a, b) => {
        if (!a.nutrition) return 1;
        if (!b.nutrition) return -1;
        return dir * (fn(a.nutrition) - fn(b.nutrition));
      });
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "protein":
        list = byNutrition((n) => n.protein, -1);
        break;
      case "kcal":
        list = byNutrition((n) => n.kcal, 1);
        break;
      default:
        // Recommended: category order, dishes with nutrition info first.
        list = [...list].sort(
          (a, b) =>
            categories.indexOf(a.category) - categories.indexOf(b.category) ||
            Number(!!b.nutrition) - Number(!!a.nutrition),
        );
    }
    return list;
  }, [q, category, diet, active, sort]);

  const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const filterCount = diet.length + active.length;
  const reset = () => {
    setQuery("");
    setCategory("All");
    setDiet([]);
    setActive([]);
    setSort("recommended");
  };

  const filterPanel = (
    <div className="space-y-8">
      <fieldset>
        <legend className="mb-3 text-sm font-semibold text-ink">Food type</legend>
        <div className="flex flex-wrap gap-2">
          {diets.map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={diet.includes(d)}
              onClick={() => setDiet(toggle(diet, d))}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition",
                diet.includes(d) ? "border-brand-500 bg-brand-50 text-brand-800" : "border-line bg-white hover:border-ink/25",
              )}
            >
              <DietMark diet={d} />
              {dietLabels[d]}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-sm font-semibold text-ink">Dietary preference</legend>
        <div className="space-y-1">
          {prefs.map((p) => (
            <label key={p.id} className="flex cursor-pointer items-center gap-3 rounded-xl px-1 py-2 text-[15px] hover:bg-ink/[0.03]">
              <input
                type="checkbox"
                checked={active.includes(p.id)}
                onChange={() => setActive(toggle(active, p.id))}
                className="size-[18px] rounded accent-brand-500"
              />
              {p.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="sort" className="mb-3 block text-sm font-semibold text-ink">
          Sort by
        </label>
        <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field">
          {sorts.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      {filterCount > 0 && (
        <button type="button" onClick={() => { setDiet([]); setActive([]); }} className="text-sm font-semibold text-brand-700 hover:underline">
          Clear filters
        </button>
      )}
    </div>
  );

  return (
    <div>
      {/* search + categories */}
      <div className="sticky top-[84px] z-30 -mx-5 border-b border-line/70 bg-cream/90 px-5 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink-mute" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes, e.g. paneer"
              aria-label="Search dishes"
              className="field h-13 rounded-full pl-12"
            />
          </div>
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="relative inline-flex h-13 items-center gap-2 rounded-full border border-line bg-white px-5 font-semibold lg:hidden"
          >
            <SlidersHorizontal className="size-4" aria-hidden />
            <span className="hidden sm:inline">Filters</span>
            {filterCount > 0 && (
              <span className="grid size-5 place-items-center rounded-full bg-brand-500 text-[11px] text-white">{filterCount}</span>
            )}
          </button>
        </div>
        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto" role="tablist" aria-label="Categories">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition",
                category === c ? "bg-ink text-white" : "bg-white text-ink-soft ring-1 ring-line hover:text-ink hover:ring-ink/20",
              )}
            >
              {c}
              <span className={cn("ml-1.5 text-xs", category === c ? "text-white/60" : "text-ink-mute")}>
                {c === "All" ? dishes.length : countBy(c)}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-[230px]">{filterPanel}</div>
        </aside>

        <div>
          <div className="mb-5 flex items-center justify-between text-sm text-ink-mute" aria-live="polite">
            <span>
              <b className="text-ink">{results.length}</b> {results.length === 1 ? "dish" : "dishes"}
              {category !== "All" && <> in {category}</>}
            </span>
            {(filterCount > 0 || q || category !== "All") && (
              <button type="button" onClick={reset} className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline">
                <X className="size-3.5" aria-hidden /> Reset all
              </button>
            )}
          </div>

          {results.length === 0 ? (
            <div className="flex flex-col items-center rounded-[28px] border border-dashed border-line bg-white px-6 py-20 text-center">
              <span className="grid size-16 place-items-center rounded-full bg-brand-100 text-brand-600">
                <SearchX className="size-7" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">No dishes match</h3>
              <p className="mt-2 max-w-sm text-ink-mute">Try a different search or remove a filter. Our dietitians can also suggest dishes for you.</p>
              <button type="button" onClick={reset} className="mt-6 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white">
                Show all dishes
              </button>
            </div>
          ) : (
            <motion.ul layout className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {results.map((d) => (
                  <motion.li
                    key={d.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                  >
                    <DishCard dish={d} className="h-full" />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </div>
      </div>

      {/* mobile filter sheet */}
      <AnimatePresence>
        {filtersOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.div className="absolute inset-0 bg-brand-950/40" onClick={() => setFiltersOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-[32px] bg-cream p-6 pb-8"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-xl font-bold">Filters</h2>
                <button type="button" onClick={() => setFiltersOpen(false)} className="grid size-10 place-items-center rounded-full hover:bg-ink/5" aria-label="Close filters">
                  <X className="size-5" aria-hidden />
                </button>
              </div>
              {filterPanel}
              <button type="button" onClick={() => setFiltersOpen(false)} className="mt-8 h-14 w-full rounded-full bg-brand-500 font-semibold text-white">
                Show {results.length} dishes
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
