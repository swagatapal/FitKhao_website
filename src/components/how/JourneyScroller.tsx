"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { journey } from "@/data/journey";
import { cn } from "@/lib/format";


export function JourneyScroller() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(journey.length - 1, Math.max(0, Math.floor(v * journey.length)))));

  return (
    <div ref={ref} className="relative grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
      {/* sticky visual (desktop) */}
      <div className="hidden lg:block">
        <div className="sticky top-28">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[40px] bg-brand-900 shadow-float">
            {journey.map((s, i) => (
              <motion.div key={s.title} className="absolute inset-0" initial={false} animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 1.06 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                <Image src={s.image} alt="" fill sizes="560px" className="object-cover" />
              </motion.div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-transparent" />
            <div className="absolute inset-x-8 bottom-8 text-white">
              <p className="font-display text-sm font-bold text-brand-300">
                Step {active + 1} of {journey.length}
              </p>
              <p className="mt-1 font-display text-3xl font-bold">{journey[active].title}</p>
              <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/20">
                <motion.div className="h-full origin-left rounded-full bg-brand-400" style={{ scaleX: progress }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <ol className="relative space-y-6 lg:space-y-[28vh] lg:py-[8vh]">
        {journey.map((s, i) => (
          <li key={s.title} className={cn("relative rounded-[32px] border bg-white p-7 transition-all duration-500 sm:p-9", active === i ? "border-brand-300 shadow-lift" : "border-line lg:opacity-60")}>
            <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-3xl bg-brand-800 lg:hidden">
              <Image src={s.image} alt="" fill sizes="100vw" className="object-cover" />
            </div>
            <div className="flex items-center gap-4">
              <span className={cn("grid size-12 place-items-center rounded-2xl transition-colors", active === i ? "bg-brand-500 text-white" : "bg-brand-100 text-brand-700")}>
                <s.icon className="size-5" aria-hidden />
              </span>
              <span className="font-display text-sm font-bold uppercase tracking-widest text-ink-mute">Step {i + 1}</span>
            </div>
            <h3 className="mt-5 font-display text-3xl font-bold tracking-tight">{s.title}</h3>
            <p className="mt-3 text-lg leading-relaxed text-ink-soft">{s.text}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {s.detail.map((d) => (
                <li key={d} className="rounded-full bg-cream px-3.5 py-1.5 text-sm font-medium ring-1 ring-line">
                  {d}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
