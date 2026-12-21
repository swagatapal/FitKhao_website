import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, FileText, GraduationCap, Languages, MessageSquareHeart, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { AppBadges } from "@/components/layout/AppBadges";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/misc";
import { Reveal, Stagger, RevealItem } from "@/components/ui/Reveal";
import { dietitians } from "@/data/people";
import { pricing } from "@/config/pricing";
import { formatINR } from "@/lib/format";

export const metadata: Metadata = {
  title: "Consult a Dietitian – Book an online consultation",
  description: `One-to-one online consultation with a FitKhao dietitian for ${formatINR(pricing.consultation.fee)}, booked in the FitKhao app. No meal plan required.`,
  alternates: { canonical: "/consult" },
};

const covers = [
  { icon: FileText, title: "Your history and reports", text: "Bring recent blood work, prescriptions and any diet you follow now." },
  { icon: MessageSquareHeart, title: "Goals and routine", text: "Your schedule, food preferences, cooking situation and what you want to change." },
  { icon: BadgeCheck, title: "Clear food guidance", text: "What to eat more of, what to limit, and how to time your meals." },
  { icon: ShieldCheck, title: "Safe, within limits", text: "Dietitians advise on food only, never on medication, and flag concerns to your doctor." },
];

export default function ConsultPage() {
  return (
    <>
      <PageHeader
        eyebrow="Consult a Dietitian"
        title={
          <>
            Expert advice, <span className="text-brand-500">built around you.</span>
          </>
        }
        lead={`A one-to-one online consultation with a qualified dietitian for ${formatINR(pricing.consultation.fee)}. Book it in the FitKhao app. A meal plan is optional.`}
      />

      {/* Meet the dietitians */}
      <section className="pb-20">
        <div className="container-x">
          {dietitians.map((d) => (
            <Reveal key={d.id} className="grid grid-cols-1 overflow-hidden rounded-[36px] bg-brand-100 md:grid-cols-[minmax(0,340px)_1fr]">
              <div className="flex items-center justify-center p-8 md:p-10">
                <div className="relative size-60 overflow-hidden rounded-full bg-white ring-8 ring-white shadow-lift sm:size-72">
                  <Image src={d.photo} alt={`${d.name}, ${d.role}`} fill sizes="288px" className="scale-[1.04] object-cover" />
                </div>
              </div>
              <div className="p-8 pt-0 md:p-12 md:pl-4">
                <p className="eyebrow">Meet your dietitian</p>
                <h2 className="display-md mt-3">{d.name}</h2>
                <p className="mt-1 text-lg text-ink-soft">{d.role}</p>
                <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">{d.bio}</p>
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <p className="flex items-center gap-2 text-sm font-semibold">
                      <GraduationCap className="size-4 text-brand-600" aria-hidden /> Qualifications & experience
                    </p>
                    <ul className="mt-3 space-y-1.5 text-[15px] text-ink-soft">
                      {d.credentials.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="flex items-center gap-2 text-sm font-semibold">
                      <Languages className="size-4 text-brand-600" aria-hidden /> Languages
                    </p>
                    <p className="mt-3 text-[15px] text-ink-soft">{d.languages.join(", ")}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {d.specialities.map((s) => (
                        <li key={s} className="rounded-full bg-white px-3 py-1 text-sm font-medium">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Booking happens in the app */}
      <section id="book" className="scroll-mt-24 bg-sand/60 py-20 sm:py-28">
        <div className="container-x">
          <Reveal className="grid grid-cols-1 items-center gap-10 rounded-[36px] bg-white p-8 shadow-soft sm:p-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <SectionHeading
                eyebrow="Book in the app"
                title="Pick a time that suits you."
                lead={`Consultations are online, by video or phone, about ${pricing.consultation.durationMinutes} minutes. Choose your dietitian and slot, pay and join, all in the FitKhao app.`}
              />
              <AppBadges className="mt-8" />
            </div>
            <div className="rounded-[28px] bg-brand-100 p-6 sm:p-8">
              <p className="font-display text-xl font-bold">Questions before you book?</p>
              <p className="mt-2 leading-relaxed text-ink-soft">
                Leave your number and our team will call you back to explain how consultations work.
              </p>
              <ButtonLink href="/support#callback" className="mt-6">
                Request a call back
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <SectionHeading eyebrow="What we cover" title="What happens in a consultation." />
          <Stagger className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {covers.map((c) => (
              <RevealItem key={c.title}>
                <div className="h-full rounded-[28px] border border-line bg-white p-7">
                  <c.icon className="size-6 text-brand-600" aria-hidden />
                  <h3 className="mt-5 font-display text-lg font-bold">{c.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{c.text}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
