import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Briefcase, Mail, MapPin, Phone, Store, UserRound } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact FitKhao – Customers, investors and franchise enquiries",
  description: "Write to FitKhao as a customer, an investor or a prospective franchisee. We reply by email, usually within two working days.",
  alternates: { canonical: "/contact" },
};

const who = [
  { icon: UserRound, title: "Customers", text: "Food, meal plans, deliveries or your account. For quick help, request a call back." },
  { icon: Briefcase, title: "Investors", text: "Tell us about yourself or your fund and what you'd like to discuss." },
  { icon: Store, title: "Franchisees", text: "Share your city, the area you have in mind and your background in food or retail." },
];

export default function ContactPage() {
  const { contact } = site;

  return (
    <>
      <PageHeader
        eyebrow="Contact us"
        title={
          <>
            Let&apos;s talk. <span className="text-brand-500">Tell us who you are.</span>
          </>
        }
        lead="Whether you eat with us, want to invest in FitKhao or open a FitKhao franchise, send us a message and the right team will reply by email."
      />
      <section className="pb-24 sm:pb-32">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <aside className="space-y-4 lg:sticky lg:top-32">
            {who.map((w) => (
              <div key={w.title} className="flex gap-4 rounded-[24px] border border-line bg-white p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-100 text-brand-700">
                  <w.icon className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="font-semibold">{w.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{w.text}</p>
                </div>
              </div>
            ))}
            <ul className="space-y-3 rounded-[24px] bg-brand-950 p-6 text-white/80">
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className="flex gap-3 hover:text-white">
                    <Mail className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden /> {contact.email}
                  </a>
                </li>
              )}
              {contact.phone && (
                <li>
                  <a href={`tel:+91${contact.phone}`} className="flex gap-3 hover:text-white">
                    <Phone className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden /> +91 {contact.phone}
                  </a>
                </li>
              )}
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden /> {contact.address}
              </li>
              <li className="pt-2 text-sm text-white/55">
                Prefer a phone call?{" "}
                <Link href="/support#callback" className="font-semibold text-brand-300 hover:underline">
                  Request a call back
                </Link>
              </li>
            </ul>
          </aside>
          <Suspense fallback={<div className="h-[760px] animate-pulse rounded-[32px] bg-white" aria-busy="true" />}>
            <EnquiryForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
