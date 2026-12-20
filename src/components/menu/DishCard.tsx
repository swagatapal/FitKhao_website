import Image from "next/image";
import Link from "next/link";
import { Flame, Leaf, WheatOff } from "lucide-react";
import type { Dish } from "@/data/menu";
import { isHighProtein } from "@/data/menu";
import { formatINR, cn } from "@/lib/format";
import { DietMark } from "@/components/ui/misc";
import { AddToCart } from "@/components/cart/AddToCart";

/**
 * `responsive` (default): a compact row on phones (photo left, details right),
 * a tall card from `sm` up. `card`: always the tall card (used in carousels).
 */
export function DishCard({
  dish,
  className,
  sizes,
  layout = "responsive",
}: {
  dish: Dish;
  className?: string;
  sizes?: string;
  layout?: "responsive" | "card";
}) {
  const n = dish.nutrition;
  const off = dish.mrp > dish.price ? Math.round(((dish.mrp - dish.price) / dish.mrp) * 100) : 0;
  const row = layout === "responsive";

  return (
    <article
      className={cn(
        "group relative flex overflow-hidden border border-line/70 bg-white transition-all duration-500 hover:border-transparent hover:shadow-lift sm:hover:-translate-y-1",
        row ? "flex-row rounded-[22px] sm:flex-col sm:rounded-[28px]" : "flex-col rounded-[28px]",
        className,
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-brand-800",
          row
            ? "m-2 aspect-square w-[34%] max-w-[136px] shrink-0 self-start rounded-[16px] sm:m-0 sm:aspect-[4/3.4] sm:w-auto sm:max-w-none sm:self-auto sm:rounded-none"
            : "aspect-[4/3.4]",
        )}
      >
        <Image
          src={dish.image}
          alt={dish.name}
          fill
          sizes={sizes ?? (row ? "(min-width: 1280px) 300px, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 136px" : "320px")}
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
        />
        <div className={cn("absolute inset-x-0 top-0 flex items-start justify-between p-3", row && "hidden sm:flex")}>
          <div className="flex flex-wrap gap-1.5">
            {isHighProtein(dish) && (
              <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-brand-700 backdrop-blur">
                High protein
              </span>
            )}
            {dish.glutenFree && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#94590b] backdrop-blur">
                <WheatOff className="size-3" aria-hidden /> GF
              </span>
            )}
            {dish.diet === "vegan" && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-veg backdrop-blur">
                <Leaf className="size-3" aria-hidden /> Vegan
              </span>
            )}
          </div>
          {off >= 8 && (
            <span className="rounded-full bg-brand-950/70 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
              {off}% off
            </span>
          )}
        </div>
        {row && off >= 8 && (
          <span className="absolute inset-x-0 bottom-0 bg-brand-950/75 py-1 text-center text-[11px] font-bold text-white backdrop-blur sm:hidden">
            {off}% off
          </span>
        )}
        {n && (
          <div
            className={cn(
              "absolute inset-x-3 bottom-3 flex items-center gap-1 rounded-2xl bg-white/90 p-1 text-[11.5px] backdrop-blur-md",
              row && "hidden sm:flex",
            )}
          >
            <span className="inline-flex items-center gap-1 rounded-xl bg-brand-900 px-2 py-1 font-bold text-white">
              <Flame className="size-3 text-saffron" aria-hidden />
              {n.kcal} kcal
            </span>
            <span className="flex flex-1 justify-around font-medium text-ink-soft">
              <span><b className="text-ink">{n.protein}g</b> P</span>
              <span><b className="text-ink">{n.carbs}g</b> C</span>
              <span><b className="text-ink">{n.fat}g</b> F</span>
            </span>
          </div>
        )}
      </div>

      <div className={cn("flex min-w-0 flex-1 flex-col", row ? "py-3 pl-1.5 pr-3 sm:p-4 sm:pt-3.5" : "p-4 pt-3.5")}>
        <div className="mb-1 flex min-w-0 items-center gap-2 text-xs font-medium text-ink-mute">
          <DietMark diet={dish.diet} />
          <span className="truncate">{dish.category}</span>
          {row && (isHighProtein(dish) || dish.diet === "vegan" || dish.glutenFree) && (
            <span className="truncate font-semibold text-brand-700 sm:hidden">
              · {[isHighProtein(dish) && "High protein", dish.diet === "vegan" && "Vegan", dish.glutenFree && "GF"].filter(Boolean).join(" · ")}
            </span>
          )}
        </div>
        <h3
          className={cn(
            "font-display font-bold leading-snug tracking-tight",
            row ? "line-clamp-2 text-[15.5px] sm:line-clamp-none sm:text-[17px]" : "text-[17px]",
          )}
        >
          <Link href={`/menu/${dish.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {dish.name}
          </Link>
        </h3>
        {row && n && (
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12.5px] text-ink-soft sm:hidden">
            <span className="inline-flex items-center gap-1 font-semibold text-ink">
              <Flame className="size-3 text-saffron" aria-hidden />
              {n.kcal} kcal
            </span>
            <span>
              <b className="font-semibold text-ink">{n.protein}g</b> P · <b className="font-semibold text-ink">{n.carbs}g</b> C ·{" "}
              <b className="font-semibold text-ink">{n.fat}g</b> F
            </span>
          </p>
        )}
        <div className={cn("mt-auto flex items-end justify-between gap-2", row ? "pt-2.5 sm:pt-4" : "pt-4")}>
          <div className="leading-none">
            <span className="font-display text-lg font-bold tabular-nums">{formatINR(dish.price)}</span>
            {off > 0 && (
              <span className="ml-1.5 text-sm text-ink-mute line-through tabular-nums">{formatINR(dish.mrp)}</span>
            )}
          </div>
          <AddToCart slug={dish.slug} name={dish.name} className="relative z-10 shrink-0" />
        </div>
      </div>
    </article>
  );
}
