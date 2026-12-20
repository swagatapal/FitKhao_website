import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Flame, Leaf, Sparkles, Truck, WheatOff } from "lucide-react";
import { dishes, getDish, relatedDishes, dietLabels, isHighProtein } from "@/data/menu";
import { formatINR } from "@/lib/format";
import { DietMark, Pill } from "@/components/ui/misc";
import { DishCard } from "@/components/menu/DishCard";
import { AddToCart } from "@/components/cart/AddToCart";
import { Reveal } from "@/components/ui/Reveal";
import { NutritionPanel } from "@/components/menu/NutritionPanel";
import { site } from "@/config/site";

export function generateStaticParams() {
  return dishes.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/menu/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const dish = getDish(slug);
  if (!dish) return {};
  const n = dish.nutrition;
  return {
    title: `${dish.name} – ${dish.category}`,
    description: `${dish.name} from FitKhao${n ? `: ${n.kcal} kcal, ${n.protein}g protein` : ""}. ${formatINR(dish.price)}. Order online, no subscription needed.`,
    alternates: { canonical: `/menu/${dish.slug}` },
    openGraph: { images: [{ url: dish.image, width: dish.imageWidth, height: dish.imageHeight }] },
  };
}

const mealLabel: Record<string, string> = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", snacks: "Snack" };

export default async function DishPage({ params }: PageProps<"/menu/[slug]">) {
  const { slug } = await params;
  const dish = getDish(slug);
  if (!dish) notFound();
  const n = dish.nutrition;
  const off = dish.mrp > dish.price ? dish.mrp - dish.price : 0;
  const related = relatedDishes(dish, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    name: dish.name,
    image: `${site.url}${dish.image}`,
    offers: { "@type": "Offer", price: dish.price, priceCurrency: "INR" },
    suitableForDiet: dish.diet === "vegan" ? "https://schema.org/VeganDiet" : dish.diet === "veg" ? "https://schema.org/VegetarianDiet" : undefined,
    ...(n && {
      nutrition: {
        "@type": "NutritionInformation",
        calories: `${n.kcal} kcal`,
        proteinContent: `${n.protein} g`,
        carbohydrateContent: `${n.carbs} g`,
        fatContent: `${n.fat} g`,
      },
    }),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container-x pt-28 sm:pt-32">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-ink-mute">
          <Link href="/menu" className="inline-flex items-center gap-1.5 font-medium text-ink-soft hover:text-ink">
            <ArrowLeft className="size-4" aria-hidden /> Explore Food
          </Link>
          <span aria-hidden>/</span>
          <Link href={`/menu?category=${encodeURIComponent(dish.category)}`} className="hover:text-ink">
            {dish.category}
          </Link>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Reveal>
            <div className="relative aspect-square overflow-hidden rounded-[40px] bg-brand-800 shadow-float lg:sticky lg:top-28">
              <Image src={dish.image} alt={dish.name} fill preload sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
              <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                {isHighProtein(dish) && <Pill tone="white">High protein</Pill>}
                {dish.glutenFree && (
                  <Pill tone="white">
                    <WheatOff className="size-3.5" aria-hidden /> Gluten-free
                  </Pill>
                )}
                {dish.diet === "vegan" && (
                  <Pill tone="white">
                    <Leaf className="size-3.5" aria-hidden /> Vegan
                  </Pill>
                )}
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal delay={0.05}>
              <div className="flex items-center gap-2 text-sm font-medium text-ink-mute">
                <DietMark diet={dish.diet} />
                {dietLabels[dish.diet]} · {dish.category}
              </div>
              <h1 className="display-md mt-3">{dish.name}</h1>

              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-display text-4xl font-extrabold tabular-nums">{formatINR(dish.price)}</span>
                {off > 0 && (
                  <>
                    <span className="text-lg text-ink-mute line-through tabular-nums">{formatINR(dish.mrp)}</span>
                    <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-sm font-semibold text-brand-700">
                      Save {formatINR(off)}
                    </span>
                  </>
                )}
              </div>
              <p className="mt-1 text-sm text-ink-mute">
                {dish.serving > 1 ? `Serves ${dish.serving}` : "1 serving"} · Taxes and delivery at checkout
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <AddToCart slug={dish.slug} name={dish.name} variant="full" />
                <Link href="/cart" className="text-sm font-semibold text-brand-700 hover:underline">
                  View cart
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="mt-10">
              {n ? (
                <NutritionPanel n={n} />
              ) : (
                <div className="rounded-3xl border border-line bg-white p-6">
                  <p className="flex items-center gap-2 font-semibold">
                    <Flame className="size-4 text-saffron" aria-hidden /> Nutrition
                  </p>
                  <p className="mt-2 text-sm text-ink-mute">
                    We&apos;re measuring this dish&apos;s calories and macros. Ask your dietitian if you need them now.
                  </p>
                </div>
              )}
            </Reveal>

            <Reveal delay={0.12} className="mt-6 grid gap-4 sm:grid-cols-2">
              {dish.ingredients.length > 0 && (
                <div className="rounded-3xl border border-line bg-white p-6 sm:col-span-2">
                  <h2 className="font-display text-lg font-bold">What&apos;s in it</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {dish.ingredients.map((i) => (
                      <li key={i} className="rounded-full bg-cream px-3.5 py-1.5 text-sm ring-1 ring-line">
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="rounded-3xl border border-line bg-white p-6">
                <Clock className="size-5 text-brand-600" aria-hidden />
                <p className="mt-3 font-semibold">Good for</p>
                <p className="text-sm text-ink-mute">{dish.meals.map((m) => mealLabel[m] ?? m).join(", ") || "Any meal"}</p>
              </div>
              <div className="rounded-3xl border border-line bg-white p-6">
                <Truck className="size-5 text-brand-600" aria-hidden />
                <p className="mt-3 font-semibold">Cooked to order</p>
                <p className="text-sm text-ink-mute">From our FSSAI-licensed kitchen in Chandannagar</p>
              </div>
            </Reveal>

            <Reveal delay={0.14} className="mt-6">
              <Link
                href="/meal-plans"
                className="group flex items-center gap-4 rounded-3xl bg-brand-900 p-6 text-white transition hover:bg-brand-800"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/10">
                  <Sparkles className="size-5 text-brand-300" aria-hidden />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-lg font-bold">Eat like this every day</span>
                  <span className="text-sm text-white/70">Get 4 dietitian-planned meals a day with a meal plan.</span>
                </span>
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="container-x py-16 sm:py-24">
          <div className="flex items-end justify-between gap-4">
            <h2 className="display-md">You might also like</h2>
            <Link href="/menu" className="hidden font-semibold text-brand-700 hover:underline sm:inline">
              All dishes
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {related.map((d) => (
              <DishCard key={d.slug} dish={d} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
