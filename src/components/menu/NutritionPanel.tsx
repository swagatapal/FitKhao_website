import type { Nutrition } from "@/data/menu";

/** Calories and macro split. Percentages are share of energy from each macro. */
export function NutritionPanel({ n }: { n: Nutrition }) {
  const energy = { protein: n.protein * 4, carbs: n.carbs * 4, fat: n.fat * 9 };
  const total = energy.protein + energy.carbs + energy.fat || 1;
  const rows = [
    { key: "protein", label: "Protein", short: "Protein", g: n.protein, color: "bg-brand-500" },
    { key: "carbs", label: "Carbohydrates", short: "Carbs", g: n.carbs, color: "bg-saffron" },
    { key: "fat", label: "Fat", short: "Fat", g: n.fat, color: "bg-[#c7795a]" },
  ] as const;

  return (
    <div className="rounded-3xl border border-line bg-white p-5 sm:p-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold leading-snug">Nutrition <span className="whitespace-nowrap">per serving</span></h2>
          <p className="text-sm text-ink-mute">Approximate values</p>
        </div>
        <p className="shrink-0 text-right">
          <span className="font-display text-4xl font-extrabold tabular-nums">{n.kcal}</span>
          <span className="ml-1 text-ink-mute">kcal</span>
        </p>
      </div>

      <div className="mt-6 flex h-3 overflow-hidden rounded-full bg-line" role="img" aria-label={`Energy split: ${rows.map((r) => `${r.label} ${Math.round((energy[r.key] / total) * 100)}%`).join(", ")}`}>
        {rows.map((r) => (
          <span key={r.key} className={r.color} style={{ width: `${(energy[r.key] / total) * 100}%` }} />
        ))}
      </div>

      <dl className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
        {rows.map((r) => (
          <div key={r.key} className="min-w-0 rounded-2xl bg-cream p-3 sm:p-4">
            <dt className="flex items-center gap-2 text-xs font-medium text-ink-mute">
              <span className={`size-2 shrink-0 rounded-full ${r.color}`} aria-hidden />
              <span className="sm:hidden">{r.short}</span>
              <span className="hidden sm:inline">{r.label}</span>
            </dt>
            <dd className="mt-1 font-display text-xl font-bold tabular-nums sm:text-2xl">
              {r.g}
              <span className="text-sm font-semibold text-ink-mute">g</span>
            </dd>
            <dd className="text-xs leading-snug text-ink-mute">{Math.round((energy[r.key] / total) * 100)}% of energy</dd>
          </div>
        ))}
      </dl>
      {n.fiber && <p className="mt-4 text-sm text-ink-mute">Fibre: {n.fiber} g</p>}
    </div>
  );
}
