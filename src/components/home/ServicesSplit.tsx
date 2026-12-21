import Image from "next/image";
import { ArrowRight, Clock, FlaskConical, Home, Video, FileText, BadgeIndianRupee } from "lucide-react";
import { dietitians } from "@/data/people";
import { diagnosticTests, pricesIndicative } from "@/data/diagnostics";
import { pricing } from "@/config/pricing";
import { formatINR } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { Pill } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/Reveal";

/** Consultation (booked in the app) + diagnostics (coming soon). */
export function ServicesSplit() {
  const d = dietitians[0];
  const popular = diagnosticTests.filter((t) => t.popular);
  const from = Math.min(...diagnosticTests.map((t) => t.price));

  return (
    <section className="py-20 sm:py-32">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-4">Book on its own</p>
          <h2 className="display-lg">Expert care, without the commitment.</h2>
          <p className="lead mx-auto mt-5 max-w-2xl">
            Consultations are a separate service: book one in the FitKhao app, no meal plan needed. Diagnostic tests are coming soon.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-5 lg:grid-cols-[1.15fr_1fr]">
          {/* Consultation */}
          <Reveal className="relative overflow-hidden rounded-[36px] bg-brand-100">
            <div className="grid grid-cols-1 h-full sm:grid-cols-[1fr_0.85fr]">
              <div className="flex flex-col p-8 sm:p-10">
                <Pill tone="white" className="self-start">
                  <Video className="size-3.5" aria-hidden /> Dietitian consultation
                </Pill>
                <h3 className="display-md mt-6">Talk to a dietitian, one to one.</h3>
                <p className="mt-4 leading-relaxed text-ink-soft">
                  Go through your condition, goals and reports with a qualified dietitian. Leave with clear food
                  guidance, and a diet chart if you choose a plan.
                </p>
                <ul className="mt-6 space-y-3 text-[15px]">
                  <li className="flex items-center gap-3">
                    <BadgeIndianRupee className="size-5 text-brand-600" aria-hidden />
                    <span>
                      <b>{formatINR(pricing.consultation.fee)}</b> per consultation
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Clock className="size-5 text-brand-600" aria-hidden />
                    Online, by video or phone
                  </li>
                  <li className="flex items-center gap-3">
                    <FileText className="size-5 text-brand-600" aria-hidden />
                    Bring your latest reports
                  </li>
                </ul>
                <div className="mt-auto pt-8">
                  <ButtonLink href="/consult" variant="dark" size="lg" icon={<ArrowRight className="size-4" />}>
                    Book a Dietitian
                  </ButtonLink>
                </div>
              </div>
              <div className="relative flex flex-col items-center justify-center gap-5 px-8 pb-10 sm:py-10 sm:pl-0">
                <div className="relative">
                  <div aria-hidden className="absolute -inset-3 rounded-full border border-dashed border-brand-300" />
                  <div className="relative size-56 overflow-hidden rounded-full bg-white shadow-lift ring-8 ring-white sm:size-60">
                    <Image src={d.photo} alt={`${d.name}, ${d.role}`} fill sizes="240px" className="scale-[1.04] object-cover" />
                  </div>
                </div>
                <div className="w-full max-w-[260px] rounded-2xl bg-white/90 p-4 text-center shadow-soft">
                  <p className="font-display font-bold">{d.name}</p>
                  <p className="text-sm text-ink-mute">{d.role}</p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-soft">{d.credentials[0]}</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Diagnostics */}
          <Reveal delay={0.1} className="relative flex flex-col overflow-hidden rounded-[36px] border border-line bg-white p-8 sm:p-10">
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-[#f5f0dc] blur-2xl" />
            <Pill tone="saffron" className="relative self-start">
              <FlaskConical className="size-3.5" aria-hidden /> Diagnostic tests · Coming soon
            </Pill>
            <h3 className="display-md relative mt-6">Know your numbers.</h3>
            <p className="relative mt-4 leading-relaxed text-ink-soft">
              Test booking with home sample collection is coming soon. You&apos;ll be able to share reports with your
              dietitian in one tap.
            </p>
            <ul className="relative mt-6 flex flex-wrap gap-2">
              {popular.map((t) => (
                <li key={t.id} className="rounded-full border border-line bg-cream px-3.5 py-1.5 text-sm font-medium">
                  {t.short ?? t.name}
                </li>
              ))}
            </ul>
            <div className="relative mt-6 flex items-center gap-3 rounded-2xl bg-cream p-4 text-sm">
              <Home className="size-5 shrink-0 text-brand-600" aria-hidden />
              <span>
                Home sample collection, coming soon
                <span className="block text-ink-mute">
                  Tests from {formatINR(from)}
                  {pricesIndicative && " (indicative)"}
                </span>
              </span>
            </div>
            <div className="relative mt-auto pt-8">
              <ButtonLink href="/diagnostics" size="lg" variant="outline" icon={<ArrowRight className="size-4" />}>
                Book a Test · Coming soon
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
