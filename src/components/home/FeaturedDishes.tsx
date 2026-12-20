"use client";

import { useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { featuredDishes, dishes } from "@/data/menu";
import { DishCard } from "@/components/menu/DishCard";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedDishes() {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  };
  useEffect(update, []);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 640), behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden bg-white py-20 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <p className="eyebrow mb-4">
              <span className="h-px w-6 bg-current" /> Order à la carte
            </p>
            <h2 className="display-lg">Healthy food that makes you hungry.</h2>
            <p className="lead mt-5">
              Order any of our {dishes.length} outlet dishes on its own in the FitKhao app, with calories and macros on
              every plate. No plan, no subscription.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex items-center gap-3">
            <div className="hidden gap-2 md:flex">
              <button
                type="button"
                onClick={() => scroll(-1)}
                disabled={edge.start}
                aria-label="Previous dishes"
                className="grid size-12 place-items-center rounded-full border border-line bg-white transition hover:border-ink/30 disabled:opacity-35"
              >
                <ArrowLeft className="size-5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => scroll(1)}
                disabled={edge.end}
                aria-label="More dishes"
                className="grid size-12 place-items-center rounded-full border border-line bg-white transition hover:border-ink/30 disabled:opacity-35"
              >
                <ArrowRight className="size-5" aria-hidden />
              </button>
            </div>
            <ButtonLink href="/menu" variant="dark" icon={<ArrowRight className="size-4" />}>
              Explore Food
            </ButtonLink>
          </Reveal>
        </div>
      </div>

      <div
        ref={track}
        onScroll={update}
        className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-6 sm:px-8 lg:px-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))]"
      >
        {featuredDishes.map((d) => (
          <div key={d.slug} className="w-[78vw] shrink-0 snap-start sm:w-[320px]">
            <DishCard dish={d} sizes="320px" layout="card" className="h-full" />
          </div>
        ))}
      </div>
    </section>
  );
}
