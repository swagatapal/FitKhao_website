import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/format";

type Variant = "primary" | "dark" | "outline" | "ghost" | "light" | "glass";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-500 text-white shadow-[0_8px_24px_-8px_rgb(87_156_69/0.7)] hover:bg-brand-600 hover:shadow-[0_12px_32px_-8px_rgb(87_156_69/0.8)]",
  dark: "bg-brand-800 text-white hover:bg-brand-900",
  outline: "border border-ink/15 bg-white/60 text-ink backdrop-blur hover:border-ink/30 hover:bg-white",
  ghost: "text-ink hover:bg-ink/5",
  light: "bg-white text-brand-800 hover:bg-brand-50",
  glass: "border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-7 text-base",
};

interface Common {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  icon?: ReactNode;
}

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  icon,
  ...rest
}: Common & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)} {...rest}>
      {children}
      {icon && (
        <span className="transition-transform duration-300 group-hover/btn:translate-x-0.5">{icon}</span>
      )}
    </Link>
  );
}

export function Button({
  variant,
  size,
  className,
  children,
  icon,
  type = "button",
  ...rest
}: Common & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button type={type} className={buttonClass(variant, size, className)} {...rest}>
      {children}
      {icon && (
        <span className="transition-transform duration-300 group-hover/btn:translate-x-0.5">{icon}</span>
      )}
    </button>
  );
}
