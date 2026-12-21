import type { Metadata } from "next";
import { Clock3, FileHeart, FlaskConical, Home, Share2, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Stagger, RevealItem } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Book a Diagnostic Test – Coming soon",
  description: "Diagnostic test booking with home sample collection is coming soon to FitKhao. Reports will go straight to your dietitian.",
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
        eyebrow="Book a Test · Coming soon"
        title={
          <>
            Know your numbers. <span className="text-brand-500">Plan with them.</span>
          </>
        }
        lead="Diagnostic test booking is coming soon to FitKhao: common tests with home sample collection, and reports you can share with your dietitian."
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
          <Reveal className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[36px] bg-brand-950 p-8 text-white sm:p-12 md:grid-cols-[1.3fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-saffron/20 px-3 py-1 text-sm font-semibold text-saffron">
                <Clock3 className="size-4" aria-hidden /> Coming soon
              </span>
              <h2 className="display-md mt-5">Test booking is on its way.</h2>
              <p className="mt-4 max-w-xl leading-relaxed text-white/70">
                We&apos;re partnering with labs to bring HbA1c, lipid profile, thyroid, vitamin and other tests to FitKhao.
                Until then, share any recent reports with your dietitian during your consultation.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/consult">Consult a Dietitian</ButtonLink>
                <ButtonLink href="/support#callback" variant="glass">
                  Request a call back
                </ButtonLink>
              </div>
            </div>
            <div aria-hidden className="relative mx-auto grid aspect-square w-full max-w-[260px] place-items-center">
              <span className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-white/15" />
              <span className="absolute inset-8 rounded-full bg-brand-500/15" />
              <span className="relative grid size-28 place-items-center rounded-[32px] bg-white text-brand-600 shadow-float">
                <FlaskConical className="size-12" strokeWidth={1.6} />
              </span>
            </div>
          </Reveal>
          <p className="mt-10 max-w-3xl text-xs leading-relaxed text-ink-mute">
            Test results should be interpreted by your doctor. FitKhao dietitians use reports to guide your diet only and
            do not diagnose conditions.
          </p>
        </div>
      </section>
    </>
  );
}
