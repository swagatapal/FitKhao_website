import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/config/site";

export function FinalCta({
  title = "Start your healthy journey.",
  text = "Book a consultation, pick a plan, or just order lunch in the FitKhao app. However you start, we'll help you eat better.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="pb-24 sm:pb-32">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-[44px] bg-brand-800 px-6 py-16 text-white sm:px-12 sm:py-20">
          <Image
            src="/dishes/high-protein-vegan-salad.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-30 [mask-image:linear-gradient(to_left,black,transparent_75%)]"
          />
          <div className="relative max-w-2xl">
            <p className="font-display text-lg font-bold text-brand-300">{site.slogan}</p>
            <h2 className="display-lg mt-4">{title}</h2>
            <p className="lead mt-5 text-white/75">{text}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/meal-plans#pricing" size="lg" variant="light" icon={<ArrowRight className="size-4" />}>
                See Meal Plans
              </ButtonLink>
              <ButtonLink href="/menu" size="lg" variant="glass">
                Explore Food
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
