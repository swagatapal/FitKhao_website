import Image from "next/image";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/people";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <section className="py-20 sm:py-32">
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal className="relative order-last aspect-square overflow-hidden rounded-[40px] bg-brand-800 lg:order-first">
          <Image src="/dishes/gf-vegan-ramen-bowl-refreshing.webp" alt="FitKhao vegan ramen bowl, refreshing" fill sizes="(min-width:1024px) 520px, 100vw" className="object-cover" />
          <div className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-brand-800 backdrop-blur">
            Vegan ramen bowl · Refreshing
          </div>
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow mb-4">
              <span className="h-px w-6 bg-current" /> In their words
            </p>
            <h2 className="display-lg">What our customers say.</h2>
          </Reveal>
          <div className="mt-12 space-y-10">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <figure className="relative border-l-2 border-brand-500 pl-7">
                  <Quote className="absolute -left-3 -top-1 size-6 rounded-full bg-cream p-1 text-brand-500" aria-hidden />
                  <blockquote className="font-display text-[clamp(1.35rem,1.1rem+1vw,2rem)] font-semibold leading-snug tracking-tight text-ink">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-4 text-sm text-ink-mute">
                    {t.author} · {t.context}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
