import Image from "next/image";
import { ArrowRight, ChefHat, ClipboardList, MessagesSquare, Truck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/misc";
import { Stagger, RevealItem } from "@/components/ui/Reveal";
import { pricing } from "@/config/pricing";

/**
 * Step artwork comes from the FitKhao app: the consult form screen and the
 * app's onboarding illustrations (assets/images/o1–o3), so the website and
 * the app tell the same story.
 */
const steps = [
  {
    n: "01",
    icon: MessagesSquare,
    title: "Consult",
    text: "A dietitian goes through your condition, goals and reports, in the app and on a call.",
    image: "/brand/app-consult-form.webp",
    kind: "screen" as const,
    tint: "bg-brand-100",
  },
  {
    n: "02",
    icon: ClipboardList,
    title: "Personalise",
    text: "You get a diet chart built for your body, picked from our 220+ FitKhao bowls and wraps.",
    image: "/illustrations/personalise.webp",
    kind: "art" as const,
    tint: "bg-[#fdf1e4]",
  },
  {
    n: "03",
    icon: ChefHat,
    title: "Prepare",
    text: `Our chefs cook ${pricing.mealsPerDay} meals a day from your chart, in our own FSSAI-licensed kitchen.`,
    image: "/illustrations/prepare.webp",
    kind: "art" as const,
    tint: "bg-[#eef1f6]",
  },
  {
    n: "04",
    icon: Truck,
    title: "Deliver",
    text: `Meals arrive at your door on a planned route. Every ${pricing.reviewEveryDays} days your dietitian reviews and adjusts.`,
    image: "/illustrations/deliver.webp",
    kind: "art" as const,
    tint: "bg-brand-50",
  },
];

export function HowItWorksPreview() {
  return (
    <section className="bg-sand/60 py-20 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="How FitKhao works"
          title={
            <>
              From your first consult
              <br className="hidden sm:block" /> to your doorstep.
            </>
          }
          lead="One connected loop, led by a dietitian and cooked in our own kitchen."
          action={
            <ButtonLink href="/how-it-works" variant="outline" icon={<ArrowRight className="size-4" />}>
              See the full journey
            </ButtonLink>
          }
        />

        <Stagger className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <RevealItem key={s.title}>
              <div className="group relative h-full overflow-hidden rounded-[28px] bg-white p-2 shadow-soft transition-shadow duration-500 hover:shadow-lift">
                <div className={`relative aspect-[5/4] overflow-hidden rounded-[22px] ${s.tint}`}>
                  {s.kind === "screen" ? (
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="(min-width:1024px) 300px, 50vw"
                      className="object-cover object-left transition-transform duration-[1.2s] group-hover:scale-105"
                    />
                  ) : (
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="(min-width:1024px) 300px, 50vw"
                      className="object-contain p-6 transition-transform duration-[1.2s] group-hover:scale-105"
                    />
                  )}
                  <span className="absolute left-4 top-4 font-display text-sm font-bold text-ink/50">{s.n}</span>
                  <span className="absolute bottom-4 left-4 grid size-11 place-items-center rounded-2xl bg-white text-brand-600 shadow-soft">
                    <s.icon className="size-5" aria-hidden />
                  </span>
                </div>
                <div className="p-4 pt-5">
                  <h3 className="font-display text-2xl font-bold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
                </div>
                {i < steps.length - 1 && (
                  <ArrowRight aria-hidden className="absolute -right-4 top-1/3 z-10 hidden size-6 text-brand-300 lg:block" />
                )}
              </div>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
