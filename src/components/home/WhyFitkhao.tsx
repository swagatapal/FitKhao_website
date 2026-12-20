import Image from "next/image";
import { Check, X } from "lucide-react";
import { chef } from "@/data/people";
import { pricing } from "@/config/pricing";
import { SectionHeading } from "@/components/ui/misc";
import { Reveal, Stagger, RevealItem } from "@/components/ui/Reveal";

const pillars = [
  {
    title: "Nutrition expertise",
    text: "Dietitians with nutrition degrees, and a protocol for each condition reviewed by a doctor on our advisory board.",
  },
  {
    title: "Personalised planning",
    text: `A chart written for your history and reports, then reviewed every ${pricing.reviewEveryDays} days so it keeps up with you.`,
  },
  {
    title: "Our own kitchen",
    text: "Meals cooked by our chefs in our FSSAI-licensed kitchen, not outsourced to partner restaurants.",
  },
];

const compare = [
  ["Dietitian-led plan", true, "Sometimes"],
  ["Built for medical conditions", true, "Rarely"],
  ["Cooks and delivers the meals", true, "Usually not"],
  ["Plan reviewed every 15 days", true, "Rarely"],
] as const;

export function WhyFitkhao() {
  return (
    <section className="bg-sand/60 py-20 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why FitKhao"
          title={
            <>
              Most services do one part.
              <br className="hidden md:block" /> <span className="text-brand-500">We connect all three.</span>
            </>
          }
          lead="Coaching apps give advice. Kitchens give food. FitKhao links the dietitian, the plan and the meal, so what you eat follows what your body needs."
        />

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-5 sm:mt-16 lg:grid-cols-3">
          <Stagger className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5 lg:col-span-2 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <RevealItem key={p.title}>
                <div className="h-full rounded-[28px] bg-white p-6 shadow-soft sm:p-7">
                  <span className="font-display text-5xl font-extrabold text-brand-200">0{i + 1}</span>
                  <h3 className="mt-6 font-display text-xl font-bold">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{p.text}</p>
                </div>
              </RevealItem>
            ))}
            <RevealItem className="lg:col-span-3">
              <div className="overflow-hidden rounded-[28px] bg-white shadow-soft">
                <table className="w-full text-left text-sm sm:text-[15px]">
                  <caption className="sr-only">FitKhao compared with typical healthy-eating services</caption>
                  <thead>
                    <tr className="border-b border-line text-sm text-ink-mute">
                      <th scope="col" className="w-[46%] px-4 py-4 font-medium sm:w-auto sm:px-6">What you get</th>
                      <th scope="col" className="px-2 py-4 font-display font-bold text-brand-700 sm:px-4">FitKhao</th>
                      <th scope="col" className="px-3 py-4 font-medium sm:px-4"><span className="sm:hidden">Others</span><span className="hidden sm:inline">Typical app or kitchen</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {compare.map(([label, us, them]) => (
                      <tr key={label} className="border-b border-line last:border-0">
                        <th scope="row" className="px-4 py-4 font-medium sm:px-6">{label}</th>
                        <td className="px-2 py-4 sm:px-4">
                          {us && (
                            <span className="inline-grid size-7 place-items-center rounded-full bg-brand-500 text-white">
                              <Check className="size-4" strokeWidth={3} aria-label="Yes" />
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-4 text-ink-mute sm:px-4">
                          <span className="inline-flex items-center gap-2">
                            <X className="size-4 shrink-0 text-ink-mute/60" aria-hidden /> {them}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </RevealItem>
          </Stagger>

          <Reveal delay={0.1}>
            <figure className="relative h-full min-h-[460px] overflow-hidden rounded-[28px] bg-brand-900 text-white">
              <Image src="/dishes/fitkhao-special-chicken-biriyani-raita.webp" alt="" fill sizes="(min-width:1024px) 400px, 100vw" className="object-cover opacity-70" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/40 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-7">
                <div className="flex items-center gap-4">
                  <Image src={chef.photo} alt={chef.name} width={64} height={64} className="size-16 rounded-full object-cover ring-2 ring-white/30" />
                  <div>
                    <p className="font-display text-lg font-bold">{chef.name}</p>
                    <p className="text-sm text-white/70">{chef.role}</p>
                  </div>
                </div>
                <p className="mt-5 leading-relaxed text-white/80">{chef.credentials} He leads the kitchen that cooks every FitKhao meal.</p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
