"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { BadgeCheck, ChefHat, FlaskConical, ShieldCheck, Stethoscope, Utensils } from "lucide-react";

const proof = [
  { icon: ShieldCheck, text: "Own FSSAI-licensed kitchen" },
  { icon: Stethoscope, text: "Protocols reviewed by a doctor on our advisory board" },
  { icon: BadgeCheck, text: "Dietitians with nutrition degrees" },
  { icon: ChefHat, text: "Executive chef with 38+ years of experience" },
  { icon: Utensils, text: "5,460+ outlet orders and counting" },
  { icon: FlaskConical, text: "Diagnostic tests with home collection" },
];

const statement =
  "We don't just deliver food. We deliver a healthier lifestyle through personalised nutrition, expert guidance and meals designed around your body.";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}

export function Intro() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = statement.split(" ");

  return (
    <section aria-label="About FitKhao" className="relative">
      <div className="overflow-hidden border-y border-line bg-white py-5">
        <div className="flex w-max animate-marquee gap-12 pr-12 hover:[animation-play-state:paused]">
          {[...proof, ...proof].map((p, i) => (
            <span key={i} className="inline-flex items-center gap-3 text-[15px] font-medium text-ink-soft" aria-hidden={i >= proof.length}>
              <p.icon className="size-5 text-brand-500" aria-hidden />
              {p.text}
              <span className="ml-9 size-1.5 rounded-full bg-brand-300" />
            </span>
          ))}
        </div>
      </div>

      <div className="container-x py-20 sm:py-32">
        <p className="eyebrow mb-8">
          <span className="h-px w-6 bg-current" /> Our philosophy
        </p>
        <p ref={ref} className="max-w-5xl font-display text-[clamp(1.85rem,1.2rem+2.6vw,3.6rem)] font-bold leading-[1.15] tracking-[-0.03em] text-ink">
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
        </p>
        <p className="mt-10 max-w-2xl text-lg leading-relaxed text-ink-soft">
          FitKhao is a nutrition platform with its own kitchen. A dietitian builds your plan, our chefs cook it and our
          riders bring it to your door. Every step is connected, so your food keeps up with your goals.
        </p>
      </div>
    </section>
  );
}
