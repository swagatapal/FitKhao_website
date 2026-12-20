import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/format";

export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
  className,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <header className={cn("relative overflow-hidden pb-12 pt-32 sm:pb-16 sm:pt-40", className)}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 -top-48 size-[560px] rounded-full bg-brand-100 blur-3xl" />
        <div className="absolute -right-40 top-0 size-[420px] rounded-full bg-[#f4eedb] blur-3xl" />
      </div>
      <div className={cn("container-x", align === "center" && "text-center")}>
        <Reveal className={cn("max-w-4xl", align === "center" && "mx-auto")}>
          <p className="eyebrow mb-5">
            {align === "left" && <span className="h-px w-6 bg-current" />}
            {eyebrow}
          </p>
          <h1 className="display-lg">{title}</h1>
          {lead && <p className={cn("lead mt-6 max-w-2xl", align === "center" && "mx-auto")}>{lead}</p>}
          {children}
        </Reveal>
      </div>
    </header>
  );
}
