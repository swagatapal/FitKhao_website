import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { LegalText } from "@/components/legal/LegalText";
import legal from "@/data/legal.generated.json";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that apply when you use FitKhao.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms & Conditions" lead="This is the same text that applies in the FitKhao app." />
      <section className="pb-24 sm:pb-32">
        <div className="container-x">
          <LegalText text={legal.terms.details} />
        </div>
      </section>
    </>
  );
}
