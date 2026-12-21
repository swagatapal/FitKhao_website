import type { Metadata } from "next";
import { ArrowRight, RefreshCcw } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { JourneyScroller } from "@/components/how/JourneyScroller";
import { journey } from "@/data/journey";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCta } from "@/components/home/FinalCta";
import { pricing } from "@/config/pricing";

export const metadata: Metadata = {
  title: "How It Works – From consultation to your doorstep",
  description: `Consultation, personalised diet chart, food preparation, quality control, home delivery and a dietitian review every ${pricing.reviewEveryDays} days.`,
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="How It Works"
        title={
          <>
            One loop. <span className="text-brand-500">Six steps.</span> Built around you.
          </>
        }
        lead="Here's what happens between your first consultation and every meal at your door, and why it keeps getting better."
      >
        <ol className="mt-10 flex flex-wrap items-center gap-2 text-sm font-medium" aria-label="Journey overview">
          {journey.map((s, i) => (
            <li key={s.title} className="flex items-center gap-2">
              <span className="rounded-full bg-white px-3.5 py-1.5 ring-1 ring-line">{s.title}</span>
              {i < journey.length - 1 && <ArrowRight className="size-4 text-brand-400" aria-hidden />}
            </li>
          ))}
          <li className="flex items-center gap-2 text-brand-700">
            <RefreshCcw className="size-4" aria-hidden /> repeat
          </li>
        </ol>
      </PageHeader>

      <section className="pb-24 sm:pb-32">
        <div className="container-x">
          <JourneyScroller />
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x">
          <Reveal className="grid grid-cols-1 gap-8 rounded-[40px] bg-brand-100 p-8 sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <h2 className="display-md">Not ready for a plan? Start smaller.</h2>
              <p className="lead mt-4">Every part of FitKhao can be used on its own in the app: order a single dish or book a consultation. Diagnostic tests are coming soon.</p>
            </div>
            <div className="flex flex-col gap-3">
              <ButtonLink href="/menu" variant="dark" icon={<ArrowRight className="size-4" />}>Explore Food</ButtonLink>
              <ButtonLink href="/consult" variant="outline">Book a Dietitian</ButtonLink>
              <ButtonLink href="/support#callback" variant="outline">Request a call back</ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
