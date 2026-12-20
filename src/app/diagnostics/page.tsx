import type { Metadata } from "next";
import { FileHeart, Home, Share2, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { DiagnosticsBooking } from "@/components/booking/DiagnosticsBooking";
import { Stagger, RevealItem } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Book a Diagnostic Test – Home sample collection",
  description: "Book HbA1c, lipid profile, kidney and liver function, thyroid, vitamin and other tests with home sample collection where available. No meal plan needed.",
  alternates: { canonical: "/diagnostics" },
};

const perks = [
  { icon: Home, title: "Home collection", text: "Available for most tests in our service areas." },
  { icon: FileHeart, title: "Reports in the app", text: "Get your results digitally, and keep them in one place." },
  { icon: Share2, title: "Share with your dietitian", text: "Use your reports to build or review your diet chart." },
  { icon: ShieldCheck, title: "Partner labs", text: "Samples are processed by our partner laboratories." },
];

export default function DiagnosticsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Book a Test"
        title={
          <>
            Know your numbers. <span className="text-brand-500">Plan with them.</span>
          </>
        }
        lead="Book common diagnostic tests with home sample collection where available. It's a separate service, no meal plan or consultation required."
      />
      <section className="pb-12">
        <div className="container-x">
          <Stagger className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
            {perks.map((p) => (
              <RevealItem key={p.title}>
                <div className="flex h-full flex-col gap-3 rounded-3xl bg-white p-4 shadow-soft sm:flex-row sm:gap-4 sm:p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-2xl sm:size-11 bg-brand-100 text-brand-700">
                    <p.icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-semibold leading-snug">{p.title}</span>
                    <span className="mt-1 block text-[13px] leading-snug text-ink-mute sm:text-sm">{p.text}</span>
                  </span>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>
      <section id="tests" className="scroll-mt-28 pb-24 sm:pb-32">
        <div className="container-x">
          <DiagnosticsBooking />
          <p className="mt-10 max-w-3xl text-xs leading-relaxed text-ink-mute">
            Test results should be interpreted by your doctor. FitKhao dietitians use reports to guide your diet only and
            do not diagnose conditions.
          </p>
        </div>
      </section>
    </>
  );
}
