"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CalendarCheck2, Check, Flame, Stethoscope } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { pricing } from "@/config/pricing";
import { getDish } from "@/data/menu";

const ease = [0.22, 1, 0.36, 1] as const;

const heroDish = getDish("vegan-ramen-bowl-power-packed")!;
const chartMeals = [
  { time: "Breakfast", name: "Oats chilla with vegetables" },
  { time: "Lunch", name: "Methi ragi wrap, paneer" },
  { time: "Snack", name: "Sprouted gram salad" },
  { time: "Dinner", name: "Vegan ramen, power packed" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const imgRotate = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 18]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);

  const words = ["Eat Better.", "Feel Better.", "Live Healthier."];

  return (
    <section ref={ref} className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      {/* soft background wash */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 -top-40 size-[640px] rounded-full bg-brand-100 blur-3xl" />
        <div className="absolute right-0 top-1/3 size-[520px] rounded-full bg-[#f4eedb] blur-3xl" />
      </div>

      <div className="container-x grid grid-cols-1 items-center gap-10 pb-14 sm:gap-14 sm:pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-24">
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 py-1.5 pl-1.5 pr-4 text-sm font-medium text-brand-800 backdrop-blur"
          >
            <span className="rounded-full bg-brand-500 px-2.5 py-0.5 text-xs font-bold text-white">11</span>
            <span>
              nutrition categories<span className="hidden min-[400px]:inline">, one dietitian-led platform</span>
            </span>
          </motion.p>

          <h1 className="mt-7 font-display text-[clamp(2.7rem,1.2rem+4.4vw,5.1rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink">
            {words.map((w, i) => (
              <motion.span
                key={w}
                className={i === 1 ? "block text-brand-500 sm:whitespace-nowrap" : "block sm:whitespace-nowrap"}
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.9, ease, delay: 0.1 + i * 0.12 }}
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="lead mt-7 max-w-xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.5 }}
          >
            Personalised nutrition, expert dietitian guidance and freshly prepared healthy meals, delivered to your
            doorstep.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.62 }}
          >
            <ButtonLink href="/meal-plans" size="lg" icon={<ArrowRight className="size-4" />}>
              Explore Meal Plans
            </ButtonLink>
            <ButtonLink href="/consult" size="lg" variant="outline">
              Book a Consultation
            </ButtonLink>
          </motion.div>

          <motion.p
            className="mt-5 text-sm text-ink-mute"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            Just hungry?{" "}
            <Link href="/menu" className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:decoration-brand-600">
              Order a single dish
            </Link>
            . No subscription needed.
          </motion.p>

          <motion.dl
            className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-7 sm:mt-12 sm:gap-6 sm:pt-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.8 }}
          >
            {[
              ["220+", "plan dishes"],
              [`${pricing.mealsPerDay}`, "meals a day"],
              [`${pricing.reviewEveryDays}-day`, "dietitian reviews"],
            ].map(([k, v]) => (
              <div key={v}>
                <dt className="sr-only">{v}</dt>
                <dd className="whitespace-nowrap font-display text-[26px] font-extrabold tracking-tight text-ink min-[400px]:text-3xl sm:text-4xl">{k}</dd>
                <dd className="mt-1 text-[13px] leading-snug text-ink-mute sm:text-sm">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Visual */}
        <motion.div
          className="relative mx-auto aspect-square w-full max-w-[600px]"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.15 }}
        >
          <div className="absolute inset-0 overflow-hidden rounded-[44px] bg-[radial-gradient(120%_120%_at_30%_20%,#1f7a45_0%,#0d4527_55%,#082c18_100%)] shadow-float">
            <div className="grain absolute inset-0 opacity-60" />
            <svg aria-hidden viewBox="0 0 600 600" className="absolute inset-0 size-full animate-spin-slow opacity-25">
              <defs>
                <path id="ring" d="M300,300 m-255,0 a255,255 0 1,1 510,0 a255,255 0 1,1 -510,0" />
              </defs>
              <text className="fill-white font-display text-[17px] font-semibold uppercase tracking-[0.5em]">
                <textPath href="#ring">Consult · Personalise · Prepare · Deliver · Review · </textPath>
              </text>
            </svg>
          </div>

          <motion.div style={{ y: imgY, rotate: imgRotate }} className="absolute inset-[15%]">
            <div className="relative size-full overflow-hidden rounded-full shadow-[0_40px_80px_-20px_rgb(0_0_0/0.55)] ring-1 ring-white/10">
              <Image
                src={heroDish.image}
                alt="FitKhao power-packed vegan ramen bowl with tofu, buckwheat noodles, greens, mushrooms and corn"
                fill
                preload
                sizes="(min-width: 1024px) 460px, 80vw"
                className="scale-[1.12] object-cover"
              />
            </div>
          </motion.div>

          {/* floating: nutrition */}
          <motion.div
            style={{ y: cardY }}
            className="absolute left-2 top-[3%] sm:-left-8 sm:top-[12%]"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.7 }}
          >
            <div className="animate-float rounded-3xl border border-white/60 bg-white/85 p-3 pr-4 shadow-lift backdrop-blur-xl sm:p-4 sm:pr-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-mute">On your plate</p>
              <p className="mt-0.5 font-display text-sm font-bold sm:text-[15px]">Vegan Ramen · Power Packed</p>
              <div className="mt-2 flex items-center gap-3 text-[13px] sm:mt-3 sm:text-sm">
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-900 px-2.5 py-1 text-xs font-bold text-white">
                  <Flame className="size-3 text-saffron" aria-hidden />
                  {heroDish.nutrition?.kcal} kcal
                </span>
                <span className="text-ink-soft">
                  <b className="text-ink">{heroDish.nutrition?.protein}g</b> protein
                </span>
              </div>
            </div>
          </motion.div>

          {/* floating: diet chart */}
          <motion.div
            className="absolute bottom-[3%] right-2 w-[min(250px,72%)] sm:-right-6 sm:bottom-[7%] sm:w-[280px]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.85 }}
          >
            <div className="rounded-3xl border border-white/60 bg-white/90 p-3.5 shadow-lift backdrop-blur-xl sm:p-4">
              <div className="flex items-center justify-between">
                <p className="font-display text-sm font-bold">Today&apos;s diet chart</p>
                <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-700">4 meals</span>
              </div>
              <ul className="mt-2.5 space-y-1.5 sm:mt-3 sm:space-y-2">
                {chartMeals.map((m, i) => (
                  <li key={m.time} className="flex min-w-0 items-center gap-2 text-[12px] sm:gap-2.5 sm:text-[12.5px]">
                    <span
                      className={
                        i < 2
                          ? "grid size-5 place-items-center rounded-full bg-brand-500 text-white"
                          : "grid size-5 place-items-center rounded-full border border-line"
                      }
                    >
                      {i < 2 && <Check className="size-3" strokeWidth={3} aria-hidden />}
                    </span>
                    <span className="w-[58px] shrink-0 font-semibold text-ink-mute sm:w-[62px]">{m.time}</span>
                    <span className="min-w-0 truncate text-ink">{m.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* floating: review chip */}
          <motion.div
            className="absolute right-[8%] top-[5%] hidden sm:block"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease, delay: 1 }}
          >
            <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/15 py-2 pl-2 pr-4 text-sm font-medium text-white backdrop-blur-md">
              <span className="grid size-7 place-items-center rounded-full bg-white text-brand-700">
                <Stethoscope className="size-3.5" aria-hidden />
              </span>
              Dietitian-approved
            </div>
          </motion.div>
          <motion.div
            className="absolute bottom-[30%] left-[4%] hidden sm:block"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease, delay: 1.1 }}
          >
            <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/15 py-2 pl-2 pr-4 text-sm font-medium text-white backdrop-blur-md">
              <span className="grid size-7 place-items-center rounded-full bg-saffron text-brand-950">
                <CalendarCheck2 className="size-3.5" aria-hidden />
              </span>
              Review every {pricing.reviewEveryDays} days
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
