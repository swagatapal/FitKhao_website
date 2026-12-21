import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CalendarCheck2, ChefHat, ClipboardList, MessagesSquare, Target, Truck, Check, X } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PlanPricing } from "@/components/plans/PlanPricing";
import { AppBadges } from "@/components/layout/AppBadges";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/Reveal";
import { FaqList } from "@/components/home/Faq";
import { pricing } from "@/config/pricing";
import { plans, cheapestPlan, lengthLabel } from "@/data/plans";
import { formatINR } from "@/lib/format";

export const metadata: Metadata = {
  title: "Personalised Meal Plans – 4 dietitian-planned meals a day",
  description: `Dietitian-led meal plans for 11 nutrition categories. ${plans.length} plans, from ${cheapestPlan ? `${formatINR(cheapestPlan.price)} for ${cheapestPlan.days} days` : "7 days"}. Subscribe in the FitKhao app.`,
  alternates: { canonical: "/meal-plans" },
};

const journey = [
  { icon: Target, title: "Select your health goal", text: "Pick a nutrition category, from general wellness to diabetes, pregnancy or kidney care." },
  { icon: MessagesSquare, title: "Book a dietitian consultation", text: "Your dietitian reviews your condition, goals and reports, in the app and on a call." },
  { icon: ClipboardList, title: "Receive your diet chart", text: "A personalised chart for your body, built from our 220+ FitKhao bowls and wraps." },
  { icon: ChefHat, title: "Our kitchen prepares your meals", text: `Our chefs cook all ${pricing.mealsPerDay} meals on your chart, every day, in our own FSSAI-licensed kitchen.` },
  { icon: Truck, title: "Meals at your doorstep", text: "Packed, sorted by route and delivered fresh to your door." },
  { icon: CalendarCheck2, title: `Review every ${pricing.reviewEveryDays} days`, text: "Your dietitian checks your progress and latest results, and adjusts your chart." },
];

const compare = [
  ["Dietitian consultation", true, false],
  ["Personalised diet chart", true, false],
  ["Chosen from 220+ plan-only dishes", true, false],
  [`${pricing.mealsPerDay} meals a day, delivered`, true, false],
  [`Review every ${pricing.reviewEveryDays} days`, true, false],
  ["Order any time, no commitment", false, true],
  ["Calories and macros on each dish", true, true],
] as const;

const planFaqs = [
  { q: "What are the four meals?", a: "Breakfast, lunch, an evening snack and dinner, as set out on your diet chart. Your dietitian decides portions and timing." },
  { q: "Can I pause or change my plan?", a: "Talk to your dietitian or our team in the app. Your chart can be adjusted at each review, and plans can be renewed or extended." },
  { q: "Do I need recent reports?", a: "They help. Bring any recent blood work to your consultation. Diagnostic test booking on FitKhao is coming soon." },
  { q: "Where do I subscribe?", a: "In the FitKhao app on Android or iPhone. The website lists the plans and prices so you can compare them first." },
  { q: "Is a meal plan medical treatment?", a: "No. Plans support you in managing your condition through food, alongside your doctor's care. Our dietitians never change medication." },
];

export default function MealPlansPage() {
  return (
    <>
      <PageHeader
        eyebrow="Personalised Meal Plans"
        title={
          <>
            Four meals a day, <span className="text-brand-500">planned around your body.</span>
          </>
        }
        lead={`A dietitian writes your chart. Our kitchen cooks it. We deliver it daily and review it every ${pricing.reviewEveryDays} days. ${cheapestPlan ? ` Plans from ${formatINR(cheapestPlan.price)} for ${lengthLabel(cheapestPlan)}.` : ""}`}
      >
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#pricing" size="lg" icon={<ArrowRight className="size-4" />}>
            See plans &amp; prices
          </ButtonLink>
          <ButtonLink href="/support#callback" size="lg" variant="outline">
            Request a call back
          </ButtonLink>
        </div>
      </PageHeader>

      {/* Journey */}
      <section className="py-16 sm:py-24">
        <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading eyebrow="Your journey" title="Six steps, one loop." lead="From choosing your goal to your fortnightly review, every step is connected." />
            <Reveal delay={0.1} className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-[36px] bg-brand-800 lg:block">
              <Image src="/dishes/gf-egg-chicken-ramen-bowl-lemon-ginger.webp" alt="" fill sizes="520px" className="object-cover" />
            </Reveal>
          </div>
          <ol className="relative space-y-4">
            <span aria-hidden className="absolute bottom-10 left-[35px] top-10 w-px bg-gradient-to-b from-brand-300 via-brand-200 to-transparent" />
            {journey.map((j, i) => (
              <Reveal as="li" key={j.title} delay={i * 0.04} className="relative flex gap-6 rounded-[28px] bg-white p-6 shadow-soft">
                <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-500 text-white">
                  <j.icon className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-600">Step {i + 1}</p>
                  <h3 className="mt-1 font-display text-xl font-bold">{j.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{j.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-24 bg-sand/60 py-20 sm:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Plans & pricing"
            title="Choose your pace."
            lead="The same plans you'll find in the FitKhao app. Every plan includes nutritionist consultations, a personal diet chart and freshly cooked meals delivered daily."
          />
          <div className="mt-12">
            <PlanPricing />
          </div>
        </div>
      </section>

      {/* Start in the app */}
      <section id="start" className="scroll-mt-24 py-20 sm:py-28">
        <div className="container-x">
          <Reveal className="grid grid-cols-1 items-center gap-10 rounded-[36px] bg-brand-100 p-6 sm:p-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="eyebrow">Start your plan</p>
              <h2 className="display-md mt-3">Subscribe in the FitKhao app.</h2>
              <p className="lead mt-4 max-w-xl">
                Pick your plan, tell us your goal and choose your delivery slots in the app. Your nutritionist takes it from
                there.
              </p>
              <AppBadges className="mt-8" />
            </div>
            <div className="rounded-[28px] bg-white p-6 sm:p-8">
              <p className="font-display text-xl font-bold">Not sure which plan fits?</p>
              <p className="mt-2 leading-relaxed text-ink-soft">
                Leave your number and our team will call you to help you choose. No payment, no commitment.
              </p>
              <ButtonLink href="/support#callback" className="mt-6" icon={<ArrowRight className="size-4" />}>
                Request a call back
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Plan vs a la carte */}
      <section className="pb-24 sm:pb-32">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Plan or single dishes?" title="Two ways to eat with FitKhao." lead="A plan is a dietitian-led routine. Single dishes are for whenever you're hungry. You can do both." />
            <Reveal delay={0.1} className="mt-10 overflow-hidden rounded-[28px] border border-line bg-white">
              <table className="w-full text-left text-[15px]">
                <caption className="sr-only">Meal plan compared with single-dish orders</caption>
                <thead>
                  <tr className="border-b border-line text-sm">
                    <th scope="col" className="px-5 py-4 font-medium text-ink-mute">Included</th>
                    <th scope="col" className="px-3 py-4 text-center font-display font-bold text-brand-700">Meal plan</th>
                    <th scope="col" className="px-3 py-4 text-center font-display font-bold">Single dishes</th>
                  </tr>
                </thead>
                <tbody>
                  {compare.map(([label, plan, single]) => (
                    <tr key={label} className="border-b border-line last:border-0">
                      <th scope="row" className="px-5 py-3.5 font-medium">{label}</th>
                      {[plan, single].map((v, i) => (
                        <td key={i} className="px-3 py-3.5 text-center">
                          {v ? (
                            <Check className="mx-auto size-5 text-brand-500" strokeWidth={2.5} aria-label="Yes" />
                          ) : (
                            <X className="mx-auto size-4 text-ink-mute/50" aria-label="No" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="#pricing" icon={<ArrowRight className="size-4" />}>See the plans</ButtonLink>
              <ButtonLink href="/menu" variant="outline">Explore Food</ButtonLink>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Plan questions" title="Good to know." />
            <div className="mt-10">
              <FaqList items={planFaqs} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
