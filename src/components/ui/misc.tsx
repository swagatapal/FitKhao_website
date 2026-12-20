import type { ReactNode } from "react";
import Image from "next/image";
import { Info } from "lucide-react";
import { cn } from "@/lib/format";
import type { Diet } from "@/data/menu";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  className,
  action,
  tone = "light",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  className?: string;
  action?: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto")}>
        {eyebrow && (
          <p className={cn("eyebrow mb-4", tone === "dark" && "text-brand-300")}>
            <span className={cn("h-px w-6 bg-current", align === "center" && "hidden")} />
            {eyebrow}
          </p>
        )}
        <h2 className={cn("display-lg", tone === "dark" ? "text-white" : "text-ink")}>{title}</h2>
        {lead && (
          <p className={cn("lead mt-5 max-w-2xl", align === "center" && "mx-auto", tone === "dark" && "text-white/70")}>
            {lead}
          </p>
        )}
      </Reveal>
      {action && <Reveal delay={0.1} className="shrink-0">{action}</Reveal>}
    </div>
  );
}

const dietStyle: Record<Diet, { color: string; label: string; shape: "dot" | "tri" }> = {
  veg: { color: "border-veg text-veg", label: "Vegetarian", shape: "dot" },
  vegan: { color: "border-veg text-veg", label: "Vegan", shape: "dot" },
  egg: { color: "border-egg text-egg", label: "Contains egg", shape: "dot" },
  "non-veg": { color: "border-nonveg text-nonveg", label: "Non-vegetarian", shape: "tri" },
};

/** The Indian food-type mark: green dot for veg, brown triangle for non-veg. */
export function DietMark({ diet, className }: { diet: Diet; className?: string }) {
  const s = dietStyle[diet];
  return (
    <span
      role="img"
      aria-label={s.label}
      title={s.label}
      className={cn("inline-grid size-4 shrink-0 place-items-center rounded-[3px] border-[1.5px] bg-white", s.color, className)}
    >
      {s.shape === "dot" ? (
        <span className="size-2 rounded-full bg-current" />
      ) : (
        <span className="size-0 border-x-[4px] border-b-[7px] border-x-transparent border-b-current" />
      )}
    </span>
  );
}

export function Pill({
  children,
  className,
  tone = "mint",
}: {
  children: ReactNode;
  className?: string;
  tone?: "mint" | "white" | "dark" | "saffron" | "glass";
}) {
  const tones = {
    mint: "bg-brand-100 text-brand-700",
    white: "bg-white text-ink border border-line",
    dark: "bg-brand-900 text-white",
    saffron: "bg-[#fdf1dc] text-[#94590b]",
    glass: "bg-white/15 text-white backdrop-blur-md border border-white/20",
  };
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold", tones[tone], className)}>
      {children}
    </span>
  );
}

/** Shown on every flow that would need the backend to complete. */
export function IntegrationNotice({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      role="note"
      className={cn(
        "flex gap-3 rounded-2xl border border-[#f1dcb4] bg-[#fdf6e8] p-4 text-sm leading-relaxed text-[#7a5212]",
        className,
      )}
    >
      <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
      <div>{children}</div>
    </div>
  );
}

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image src="/brand/fitkhao-icon.png" alt="" width={36} height={36} className="size-9 shrink-0 rounded-[10px]" preload />
      <span
        className={cn(
          "font-display text-[22px] font-extrabold tracking-[-0.03em]",
          tone === "dark" ? "text-ink" : "text-white",
        )}
      >
        Fit<span className={tone === "dark" ? "text-brand-500" : "text-brand-300"}>Khao</span>
      </span>
    </span>
  );
}
