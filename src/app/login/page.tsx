import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { LoginForm } from "@/components/account/LoginForm";
import { Logo } from "@/components/ui/misc";
import { pricing } from "@/config/pricing";

export const metadata: Metadata = {
  title: "Login / Sign Up",
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <div className="container-x pb-24 pt-28 sm:pt-32">
      <div className="grid overflow-hidden rounded-[40px] border border-line bg-white shadow-soft lg:grid-cols-2">
        <div className="relative hidden min-h-[620px] bg-brand-900 lg:block">
          <Image src="/dishes/absolute-protein-salad-veg.webp" alt="" fill sizes="640px" className="object-cover opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/30" />
          <div className="absolute inset-x-10 bottom-10 text-white">
            <p className="font-display text-3xl font-bold leading-tight">One account for your food, plan, consultations and tests.</p>
            <ul className="mt-6 space-y-2 text-white/80">
              {["Track orders and deliveries", "See your diet chart and meal plan", `Reviews every ${pricing.reviewEveryDays} days`, "Keep your reports in one place"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <Check className="size-4 text-brand-300" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col justify-center p-8 sm:p-14">
          <Logo />
          <h1 className="mt-10 font-display text-4xl font-bold tracking-tight">Login or sign up</h1>
          <p className="mt-3 text-ink-soft">We&apos;ll send a one-time code to your mobile number.</p>
          <div className="mt-10">
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}
