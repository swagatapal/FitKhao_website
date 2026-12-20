import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { dishes } from "@/data/menu";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Explore Food – Healthy dishes with calories & macros",
  description: `Order from ${dishes.length} healthy dishes: salads, ramen bowls, wraps, Indian meals and more. Calories and macros on every dish. No subscription needed.`,
  alternates: { canonical: "/menu" },
};

function MenuSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading menu">
      <div className="h-[120px] animate-pulse rounded-3xl bg-white/70" />
      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:ml-[280px] xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="flex overflow-hidden rounded-[22px] border border-line bg-white sm:block sm:rounded-[28px]">
            <div className="m-2 aspect-square w-[34%] max-w-[136px] shrink-0 animate-pulse rounded-[16px] bg-brand-100 sm:m-0 sm:aspect-[4/3.4] sm:w-auto sm:max-w-none sm:rounded-none" />
            <div className="flex-1 space-y-3 p-4">
              <div className="h-3 w-1/3 animate-pulse rounded bg-line" />
              <div className="h-4 w-3/4 animate-pulse rounded bg-line" />
              <div className="h-8 w-full animate-pulse rounded bg-line/60" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <>
      <PageHeader
        eyebrow="Explore Food"
        title="Order healthy, one dish at a time."
        lead="Every dish is cooked fresh in our own kitchen, with calories and macros listed where measured. No plan or subscription needed."
      >
        <Link
          href="/meal-plans"
          className="group mt-8 inline-flex items-center gap-3 rounded-full border border-brand-200 bg-white/70 py-2 pl-2 pr-5 text-sm backdrop-blur transition hover:border-brand-400"
        >
          <span className="grid size-8 place-items-center rounded-full bg-brand-500 text-white">
            <Sparkles className="size-4" aria-hidden />
          </span>
          <span>
            Want all four meals planned for you? <b className="text-brand-700">See meal plans</b>
          </span>
          <ArrowRight className="size-4 text-brand-600 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </PageHeader>
      <section className="container-x pb-24">
        <Suspense fallback={<MenuSkeleton />}>
          <MenuExplorer />
        </Suspense>
        <p className="mt-12 text-xs leading-relaxed text-ink-mute">
          Nutrition values are approximate, per serving, and may vary slightly. If you have a food
          allergy, please check with us before ordering. Orders are cooked and delivered from our Chandannagar kitchen.
        </p>
      </section>
    </>
  );
}
