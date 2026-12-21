import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { HowItWorksPreview } from "@/components/home/HowItWorksPreview";
import { Conditions } from "@/components/home/Conditions";
import { FeaturedDishes } from "@/components/home/FeaturedDishes";
import { MealPlanSection } from "@/components/home/MealPlanSection";
import { ServicesSplit } from "@/components/home/ServicesSplit";
import { WhyFitkhao } from "@/components/home/WhyFitkhao";
import { Testimonials } from "@/components/home/Testimonials";
import { AppPromo } from "@/components/home/AppPromo";
import { FaqList } from "@/components/home/Faq";
import { FinalCta } from "@/components/home/FinalCta";
import { SectionHeading } from "@/components/ui/misc";
import { faqs } from "@/data/faqs";
import { site } from "@/config/site";

export default function HomePage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: site.name,
      slogan: site.slogan,
      url: site.url,
      logo: `${site.url}/brand/fitkhao-icon.png`,
      sameAs: [site.apps.android, site.apps.ios].filter(Boolean),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Intro />
      <HowItWorksPreview />
      <Conditions />
      <FeaturedDishes />
      <MealPlanSection />
      <ServicesSplit />
      <WhyFitkhao />
      <Testimonials />
      <AppPromo />
      <section id="faq" className="scroll-mt-28 pb-24 sm:pb-32">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="FAQ" title="Questions, answered." lead="Anything else? Ask us in the FitKhao app." />
          <FaqList items={faqs} />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
