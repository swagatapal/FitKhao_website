import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { conditions } from "@/data/conditions";
import { SectionHeading } from "@/components/ui/misc";
import { Stagger, RevealItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/format";

const groupTone: Record<string, string> = {
  wellness: "from-brand-100 to-white",
  metabolic: "from-[#e6f0e9] to-white",
  women: "from-[#f6ece6] to-white",
  intolerance: "from-[#f5f0dc] to-white",
  mind: "from-[#e8eef4] to-white",
};

export function Conditions() {
  return (
    <section className="py-20 sm:py-32" id="categories">
      <div className="container-x">
        <SectionHeading
          eyebrow="Nutrition categories"
          title="Built for your body, not an average one."
          lead="Each category has its own protocol, reviewed by a doctor on our advisory board and applied by your dietitian to your history and reports."
        />
        <Stagger className="mt-10 grid grid-cols-2 gap-2.5 sm:mt-14 sm:gap-3 lg:grid-cols-4" gap={0.04}>
          {conditions.map((c, i) => (
            <RevealItem key={c.id} className={cn(i === 0 && "col-span-2 lg:row-span-2")}>
              <Link
                href={`/meal-plans?condition=${c.id}#finder`}
                className={cn(
                  "group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-line bg-gradient-to-br p-4 transition-all sm:rounded-[26px] sm:p-6 duration-500 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift",
                  groupTone[c.group],
                  i === 0 && "min-h-[240px] p-6 sm:min-h-[260px] bg-[radial-gradient(120%_120%_at_0%_0%,#2f7d45,#123d22)] text-white",
                )}
              >
                <div className="flex items-start justify-between gap-2 sm:gap-4">
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wide whitespace-nowrap",
                      i === 0 ? "bg-white/15 text-white" : "bg-white text-brand-700 ring-1 ring-line",
                    )}
                  >
                    {c.code}
                  </span>
                  <ArrowUpRight
                    className={cn(
                      "size-4 shrink-0 sm:size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                      i === 0 ? "text-white/70" : "text-ink-mute group-hover:text-brand-600",
                    )}
                    aria-hidden
                  />
                </div>
                <div className={i === 0 ? "mt-12 sm:mt-16" : "mt-6 sm:mt-10"}>
                  <h3 className={cn("font-display font-bold tracking-tight", i === 0 ? "text-[34px] leading-tight sm:text-4xl" : "text-[16px] leading-snug sm:text-xl")}>{c.name}</h3>
                  <p className={cn("mt-2 text-[14.5px] leading-relaxed", i === 0 ? "max-w-sm text-white/75" : "hidden text-ink-soft line-clamp-2 sm:block")}>
                    {c.summary}
                  </p>
                  {i === 0 && (
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {c.focus.map((f) => (
                        <li key={f} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Link>
            </RevealItem>
          ))}
          <RevealItem className="col-span-2">
            <div className="flex h-full min-h-[150px] flex-col justify-between gap-6 rounded-[22px] border border-dashed border-brand-300 p-5 sm:min-h-[180px] sm:rounded-[26px] sm:p-6">
              <span className="grid size-9 place-items-center rounded-full bg-brand-100 text-brand-600">
                <Plus className="size-4" aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold">Something else?</h3>
                <p className="mt-2 text-[14.5px] text-ink-soft">
                  New categories are added on request.{" "}
                  <Link href="/consult" className="font-semibold text-brand-700 hover:underline">
                    Talk to a dietitian
                  </Link>
                  .
                </p>
              </div>
            </div>
          </RevealItem>
        </Stagger>
      </div>
    </section>
  );
}
