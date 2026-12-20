import Image from "next/image";
import { ArrowRight, ChefHat, ClipboardList, MessagesSquare, Truck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/misc";
import { Stagger, RevealItem } from "@/components/ui/Reveal";
import { pricing } from "@/config/pricing";

const steps = [
  {
    n: "01",
    icon: MessagesSquare,
    title: "Consult",
    text: "A dietitian goes through your condition, goals and reports, in the app and on a call.",
    image: "/brand/app-consult-form.webp",
    imageClass: "object-cover object-left",
  },
  {
    n: "02",
    icon: ClipboardList,
    title: "Personalise",
    text: "You get a diet chart built for your body, picked from our 220+ FitKhao bowls and wraps.",
    image: "/dishes/veg-methi-ragi-wrap-paneer.webp",
    imageClass: "object-cover",
  },
  {
    n: "03",
    icon: ChefHat,
    title: "Prepare",
    text: `Our chefs cook ${pricing.mealsPerDay} meals a day from your chart, in our own FSSAI-licensed kitchen.`,
    image: "/dishes/absolute-protein-salad-veg.webp",
    imageClass: "object-cover",
  },
  {
    n: "04",
    icon: Truck,
    title: "Deliver",
    text: `Meals arrive at your door on a planned route. Every ${pricing.reviewEveryDays} days your dietitian reviews and adjusts.`,
    image: "/dishes/egg-chicken-ramen-bowl-lemon-ginger.webp",
    imageClass: "object-cover",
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

        <Stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <RevealItem key={s.title}>
              <div className="group relative h-full overflow-hidden rounded-[28px] bg-white p-2 shadow-soft transition-shadow duration-500 hover:shadow-lift">
                <div className="relative aspect-[5/4] overflow-hidden rounded-[22px] bg-brand-800">
                  <Image src={s.image} alt="" fill sizes="(min-width:1024px) 300px, 50vw" className={`${s.imageClass} transition-transform duration-[1.2s] group-hover:scale-105`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 via-transparent" />
                  <span className="absolute left-4 top-4 font-display text-sm font-bold text-white/90">{s.n}</span>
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
