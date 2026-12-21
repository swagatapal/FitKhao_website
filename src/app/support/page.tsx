import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MessageSquareText, Phone, Smartphone } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { CallbackForm } from "@/components/contact/CallbackForm";
import { FaqList } from "@/components/home/Faq";
import { SectionHeading } from "@/components/ui/misc";
import { AppBadges } from "@/components/layout/AppBadges";
import { faqs } from "@/data/faqs";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Help & Support",
  description: "Reach the FitKhao team by phone or email, or request a call back. We're here to help.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  const { contact } = site;
  const channels = [
    contact.phone && { icon: Phone, label: "Call us", value: `+91 ${contact.phone}`, href: `tel:+91${contact.phone}` },
    contact.email && { icon: Mail, label: "Email us", value: contact.email, href: `mailto:${contact.email}` },
    { icon: MessageSquareText, label: "Write to us", value: "Contact form", href: "/contact" },
  ].filter(Boolean) as { icon: typeof Phone; label: string; value: string; href: string }[];

  return (
    <>
      <PageHeader
        eyebrow="Help & Support"
        title={
          <>
            We&apos;re here <span className="text-brand-500">to help.</span>
          </>
        }
        lead="Reach out to us anytime. Call or email us, or leave your number and our team will call you back."
      />

      <section className="pb-16">
        <div className="container-x grid grid-cols-1 gap-4 sm:grid-cols-3">
          {channels.map((c) => {
            const internal = c.href.startsWith("/");
            const Comp = internal ? Link : "a";
            return (
              <Comp
                key={c.label}
                href={c.href}
                className="group flex min-w-0 items-center gap-4 rounded-[24px] bg-white p-5 shadow-soft transition hover:shadow-lift"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-100 text-brand-700">
                  <c.icon className="size-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-ink-mute">{c.label}</span>
                  <span className="block truncate font-semibold">{c.value}</span>
                </span>
                <ArrowRight className="size-4 text-ink-mute transition group-hover:translate-x-0.5 group-hover:text-brand-600" aria-hidden />
              </Comp>
            );
          })}
        </div>
      </section>

      <section id="callback" className="scroll-mt-28 bg-sand/60 py-20 sm:py-28">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Request a call back"
              title="Leave your number. We'll call you."
              lead="Questions about a meal plan, a dish or a consultation? Our team calls back during working hours."
            />
            <div className="mt-10 rounded-[28px] border border-line bg-white p-6">
              <p className="flex items-center gap-2 font-semibold">
                <Smartphone className="size-5 text-brand-600" aria-hidden /> Orders, plans and bookings are in the app
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                To order food, start a subscription, book a consultation or see your account, use the FitKhao app.
              </p>
              <AppBadges className="mt-5" />
            </div>
          </div>
          <CallbackForm />
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="FAQ" title="Common questions." lead="Can't find your answer? Call us or request a call back." />
          <FaqList items={faqs} />
        </div>
      </section>
    </>
  );
}
