import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { pricing, planPrice, perMeal, monthlyRange } from "@/config/pricing";
import { getDish } from "@/data/menu";
import { formatINR } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, Stagger, RevealItem } from "@/components/ui/Reveal";

const day = [
  { time: "Breakfast", slug: "rice-paper-pockets-veg" },
  { time: "Lunch", slug: "veg-methi-ragi-wrap-paneer" },
  { time: "Snack", slug: "sprouted-gram-and-sweet-corn-salad" },
  { time: "Dinner", slug: "gf-vegan-ramen-bowl-earthy" },
];

export function MealPlanSection() {
  return (
    <section className="relative overflow-hidden bg-brand-950 py-24 text-white sm:py-32">
      <div className="grain pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute -right-40 top-0 size-[700px] rounded-full bg-brand-600/25 blur-3xl" />
      <div className="container-x relative grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <Reveal>
            <p className="eyebrow mb-4 text-brand-300">
              <span className="h-px w-6 bg-current" /> Personalised meal plans
            </p>
            <h2 className="display-lg">
              Four meals a day,
              <br />
              <span className="text-brand-300">written for you.</span>
            </h2>
            <p className="lead mt-6 max-w-lg text-white/70">
              Your dietitian builds a chart for your condition and goals. Our kitchen cooks every meal on it and delivers
              daily. Every {pricing.reviewEveryDays} days, your chart is reviewed against your latest results.
            </p>
          </Reveal>

          <Stagger className="mt-10 grid gap-3 sm:grid-cols-3">
            {pricing.plans.map((p) => (
              <RevealItem key={p.id}>
                <div
                  className={
                    p.highlight
                      ? "relative h-full rounded-3xl bg-white p-5 text-ink"
                      : "h-full rounded-3xl border border-white/15 bg-white/5 p-5 backdrop-blur"
                  }
                >
                  {p.highlight && (
                    <span className="absolute -top-2.5 right-4 rounded-full bg-saffron px-2.5 py-0.5 text-[11px] font-bold text-brand-950">
                      Best value
                    </span>
                  )}
                  <p className={p.highlight ? "text-sm font-semibold text-brand-600" : "text-sm font-semibold text-brand-300"}>
                    {p.days} days
                  </p>
                  <p className="mt-2 font-display text-[26px] font-extrabold tracking-tight tabular-nums">
                    {p.price === "by-area" ? (
                      <>
                        <span className="text-sm font-semibold opacity-60">from </span>
                        {formatINR(monthlyRange.min)}
                      </>
                    ) : (
                      formatINR(planPrice(p))
                    )}
                  </p>
                  <p className={p.highlight ? "mt-1 text-xs text-ink-mute" : "mt-1 text-xs text-white/50"}>
                    ≈ {formatINR(perMeal(p))} a meal
                  </p>
                </div>
              </RevealItem>
            ))}
          </Stagger>

          <Reveal delay={0.15} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <ButtonLink href="/meal-plans#finder" size="lg" icon={<ArrowRight className="size-4" />}>
              Find My Meal Plan
            </ButtonLink>
            <p className="text-sm text-white/50">
              Prices before {pricing.gstPercent}% GST. 30-day price depends on your area.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative">
          <div className="rounded-[36px] border border-white/10 bg-white/[0.04] p-3 backdrop-blur sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-2 py-3 sm:px-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/50">Sample day on a chart</p>
                <p className="font-display text-lg font-bold">General wellness · Veg</p>
              </div>
              <span className="rounded-full bg-brand-500/20 px-3 py-1 text-xs font-semibold text-brand-200">
                Dietitian-approved
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {day.map((m) => {
                const d = getDish(m.slug);
                if (!d) return null;
                return (
                  <div key={m.time} className="group relative aspect-[3/4] overflow-hidden rounded-[22px] bg-brand-800 sm:aspect-[4/5] sm:rounded-[26px]">
                    <Image
                      src={d.image}
                      alt={d.name}
                      fill
                      sizes="(min-width:1024px) 280px, 45vw"
                      className="object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                    <span className="absolute left-2.5 top-2.5 rounded-full sm:left-3 sm:top-3 bg-white/90 px-2.5 py-1 text-[11px] font-bold text-brand-800">
                      {m.time}
                    </span>
                    <div className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-3 sm:bottom-3">
                      <p className="line-clamp-2 font-display text-[13.5px] font-bold leading-tight sm:text-[15px]">{d.name}</p>
                      {d.nutrition && (
                        <p className="mt-1 text-[11.5px] text-white/75 sm:text-xs">
                          {d.nutrition.kcal} kcal · {d.nutrition.protein}g protein
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <ul className="grid gap-2 px-3 py-4 text-sm text-white/75 sm:grid-cols-2">
              {["Chart from 220+ FitKhao dishes", "Cooked fresh in our kitchen", "Delivered daily", `Reviewed every ${pricing.reviewEveryDays} days`].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="size-4 text-brand-300" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-3 px-2 text-xs text-white/40">Illustrative day. Your chart is written by your dietitian.</p>
        </Reveal>
      </div>
    </section>
  );
}
