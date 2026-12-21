import Image from "next/image";
import { Bell, CalendarDays, FileText, ShoppingBag } from "lucide-react";
import { getDish } from "@/data/menu";
import { formatINR } from "@/lib/format";
import { AppBadges } from "@/components/layout/AppBadges";
import { Reveal } from "@/components/ui/Reveal";

const features = [
  { icon: ShoppingBag, title: "Order dishes", text: "Calories shown for every dish" },
  { icon: CalendarDays, title: "Track your plan", text: "See today's meals and deliveries" },
  { icon: FileText, title: "Share reports", text: "Upload results for your dietitian" },
  { icon: Bell, title: "Stay on track", text: "Reminders and review alerts" },
];

const screenDishes = ["chicken-caesar-salad", "veg-methi-ragi-wrap-paneer", "vegan-ramen-bowl-earthy"]
  .map(getDish)
  .filter((d) => !!d);

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[280px] rounded-[48px] bg-ink p-3 shadow-float sm:w-[300px]">
      <div className="absolute left-1/2 top-5 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-ink" />
      <div className="overflow-hidden rounded-[38px] bg-cream">
        <div className="bg-brand-500 px-5 pb-6 pt-12 text-white">
          <p className="text-xs opacity-80">Good morning</p>
          <p className="font-display text-xl font-bold">Today&apos;s plan</p>
          <div className="mt-4 flex gap-2">
            {["B", "L", "S", "D"].map((m, i) => (
              <span key={m} className={`grid size-9 place-items-center rounded-full text-xs font-bold ${i < 2 ? "bg-white text-brand-700" : "bg-white/20"}`}>
                {m}
              </span>
            ))}
          </div>
        </div>
        <div className="space-y-3 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-mute">Popular near you</p>
          {screenDishes.map((d) => (
            <div key={d.slug} className="flex items-center gap-3 rounded-2xl bg-white p-2 shadow-soft">
              <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-brand-800">
                <Image src={d.image} alt="" fill sizes="56px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold">{d.name}</p>
                <p className="text-[11px] text-ink-mute">{d.nutrition ? `${d.nutrition.kcal} kcal` : d.category}</p>
              </div>
              <span className="pr-2 text-[13px] font-bold">{formatINR(d.price)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AppPromo() {
  return (
    <section className="pb-24 sm:pb-32">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[44px] bg-[radial-gradient(140%_120%_at_100%_0%,#dcebd3_0%,#eaf3e5_40%,#f5f8ef_100%)] px-6 py-16 sm:px-12 lg:px-16 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
            <Reveal>
              <p className="eyebrow mb-4">
                <span className="h-px w-6 bg-current" /> The FitKhao app
              </p>
              <h2 className="display-lg">Your nutrition, in your pocket.</h2>
              <p className="lead mt-5 max-w-lg">
                Order food, follow your diet chart, book consultations and tests, and talk to your dietitian, all in
                one app.
              </p>
              <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {features.map((f) => (
                  <li key={f.title} className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white text-brand-600 shadow-soft">
                      <f.icon className="size-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-semibold">{f.title}</span>
                      <span className="text-sm text-ink-mute">{f.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <AppBadges className="mt-10" />
            </Reveal>
            <Reveal delay={0.15} className="relative">
              <div aria-hidden className="absolute inset-0 m-auto size-[340px] rounded-full bg-brand-500/20 blur-3xl" />
              <div className="relative rotate-[4deg] transition-transform duration-700 hover:rotate-0">
                <PhoneMockup />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
