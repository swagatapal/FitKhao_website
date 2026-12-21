import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, ChefHat, Cpu, HeartPulse, Stethoscope } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionHeading } from "@/components/ui/misc";
import { Reveal, Stagger, RevealItem } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { FinalCta } from "@/components/home/FinalCta";
import { advisors, chef, coreTeam } from "@/data/people";
import { conditions } from "@/data/conditions";
import { serviceAreas, pricing } from "@/config/pricing";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About FitKhao – A nutrition platform with its own kitchen",
  description: "FitKhao combines dietitian consultations, personalised diet charts, its own kitchen and daily delivery into one nutrition platform.",
  alternates: { canonical: "/about" },
};

const approach = [
  {
    icon: Stethoscope,
    title: "A clinical engine",
    text: "Every nutrition category has a protocol reviewed by a doctor on our advisory board. A dietitian with a nutrition degree applies it to each person's history and results.",
  },
  {
    icon: HeartPulse,
    title: "Personal, and reviewed",
    text: `Your diet chart is written for you from our 220+ dishes and reviewed every ${pricing.reviewEveryDays} days, so it keeps pace with your latest reports.`,
  },
  {
    icon: ChefHat,
    title: "Our own kitchen",
    text: "Our chefs cook every meal in FitKhao's own FSSAI-licensed kitchen and take care of quality. Orders are packed and sorted by delivery route.",
  },
  {
    icon: Cpu,
    title: "Technology throughout",
    text: "One app connects you, your dietitian and our kitchen: consultations, reports, your chart, orders and deliveries, in one place.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About FitKhao"
        title={
          <>
            We don&apos;t just deliver food. <span className="text-brand-500">We deliver getting better.</span>
          </>
        }
        lead="FitKhao is a technology-enabled nutrition platform. A dietitian plans what you eat, our kitchen cooks it, and we bring it to your door, then we review and adjust as you go."
      />

      <section className="pb-24">
        <div className="container-x grid grid-cols-1 gap-5 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[40px] bg-brand-800 lg:aspect-auto lg:min-h-[520px]">
            <Image src="/dishes/fitkhao-special-veg-multigrain-wrap.webp" alt="FitKhao special veg multigrain wrap" fill sizes="(min-width:1024px) 700px, 100vw" className="object-cover" />
          </Reveal>
          <div className="grid gap-5">
            <Reveal delay={0.05} className="rounded-[36px] bg-brand-900 p-8 text-white sm:p-10">
              <p className="eyebrow text-brand-300">Mission</p>
              <p className="mt-4 font-display text-2xl font-bold leading-snug sm:text-3xl">
                To make eating right for your body simple, by joining expert nutrition advice with food that&apos;s cooked and delivered for you.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="rounded-[36px] bg-brand-100 p-8 sm:p-10">
              <p className="eyebrow">Vision</p>
              <p className="mt-4 font-display text-2xl font-bold leading-snug sm:text-3xl">
                A personalised nutrition platform for every household, for every condition diet can help manage.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-sand/60 py-20 sm:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Our approach" title="A nutrition platform, not a cloud kitchen." lead="Kitchens cook. Apps coach. FitKhao connects the dietitian, the plan and the meal into one loop." />
          <Stagger className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {approach.map((a) => (
              <RevealItem key={a.title}>
                <div className="h-full rounded-[32px] bg-white p-8 shadow-soft">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-500 text-white">
                    <a.icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold">{a.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{a.text}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-20 sm:py-32">
        <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="relative aspect-square overflow-hidden rounded-[40px] bg-brand-800">
              <Image src="/dishes/chicken-ramen-bowl-classic.webp" alt="" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 left-6 flex items-center gap-4 rounded-3xl bg-white p-4 pr-6 shadow-lift">
              <Image src={chef.photo} alt={chef.name} width={64} height={64} className="size-16 rounded-full object-cover" />
              <div>
                <p className="font-display font-bold">{chef.name}</p>
                <p className="text-sm text-ink-mute">{chef.role}</p>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="The kitchen" title="Cooked by chefs. Planned by dietitians." />
            <Reveal delay={0.1}>
              <p className="lead mt-6">
                Our kitchen is led by Executive Chef {chef.name}, former Head Chef at Kuwait Aviation with 38+ years of
                experience. The team cooks four meals a day for each subscriber from their chart, and the outlet menu for
                anyone who orders one dish at a time.
              </p>
              <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {["FSSAI-licensed kitchen", "220+ plan-only bowls and wraps", `${conditions.length} nutrition categories`, "Packed and routed for delivery"].map((t) => (
                  <li key={t} className="rounded-2xl border border-line bg-white px-4 py-3 font-medium">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-brand-950 py-24 text-white sm:py-32">
        <div className="container-x">
          <SectionHeading tone="dark" eyebrow="The people" title="The team behind FitKhao." lead="A core team across technology, growth, nutrition and the kitchen, with advisors from medicine, pharmaceutical technology and academia." />
          <Stagger className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreTeam.map((p) => (
              <RevealItem key={p.name}>
                <div className="h-full rounded-[28px] border border-white/10 bg-white/5 p-6">
                  <p className="text-sm font-semibold text-brand-300">{p.role}</p>
                  <p className="mt-2 font-display text-xl font-bold">{p.name}</p>
                  <p className="mt-2 text-sm text-white/60">{p.note}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>
          <h3 className="mt-16 text-sm font-semibold uppercase tracking-[0.14em] text-white/40">Advisory board</h3>
          <ul className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
            {advisors.map((a) => (
              <li key={a.name} className="border-t border-white/10 pt-5">
                <p className="font-display text-lg font-bold">{a.name}</p>
                <p className="mt-1 text-sm text-white/60">{a.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <SectionHeading eyebrow="Where we are" title="Rooted in Bengal." lead={`FitKhao started in Chandannagar, where our kitchen is based. ${site.slogan}`} />
          <Reveal delay={0.1}>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {serviceAreas.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-3 rounded-3xl border border-line bg-white p-5">
                  <span>
                    <span className="block font-semibold">{a.name}</span>
                    <span className="text-sm text-ink-mute">{a.region}</span>
                  </span>
                  <span className={a.status === "live" ? "rounded-full bg-brand-100 px-2.5 py-1 text-xs font-semibold text-brand-700" : "rounded-full bg-[#fdf1dc] px-2.5 py-1 text-xs font-semibold text-[#94590b]"}>
                    {a.status === "live" ? "Live" : "Coming soon"}
                  </span>
                </li>
              ))}
            </ul>
            <ButtonLink href="/how-it-works" variant="outline" className="mt-8" icon={<ArrowRight className="size-4" />}>
              How FitKhao works
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
