import Link from "next/link";
import { Smartphone } from "lucide-react";
import { AppBadges } from "@/components/layout/AppBadges";
import { ButtonLink } from "@/components/ui/Button";

/** Full page shown for routes that only exist in the FitKhao app (cart, login, account). */
export function AppOnlyPage({ title, text }: { title: string; text: string }) {
  return (
    <div className="container-x pb-24 pt-32 sm:pt-40">
      <div className="mx-auto max-w-2xl rounded-[40px] bg-white p-8 text-center shadow-soft sm:p-14">
        <span className="mx-auto grid size-16 place-items-center rounded-3xl bg-brand-100 text-brand-700">
          <Smartphone className="size-7" aria-hidden />
        </span>
        <h1 className="mt-7 font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-lg leading-relaxed text-ink-soft">{text}</p>
        <AppBadges className="mt-9 justify-center" />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/menu" variant="outline">
            Explore the menu
          </ButtonLink>
          <ButtonLink href="/meal-plans" variant="outline">
            See meal plans
          </ButtonLink>
        </div>
        <p className="mt-8 text-sm text-ink-mute">
          Need help?{" "}
          <Link href="/support" className="font-semibold text-brand-700 hover:underline">
            Help &amp; Support
          </Link>
        </p>
      </div>
    </div>
  );
}
