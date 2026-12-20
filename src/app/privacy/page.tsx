import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { LegalText } from "@/components/legal/LegalText";
import legal from "@/data/legal.generated.json";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How FitKhao collects, uses and protects your personal data.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy Policy" lead="This is the same text that applies in the FitKhao app." />
      <section className="pb-24 sm:pb-32">
        <div className="container-x">
          <LegalText text={legal.privacy.details} />
        </div>
      </section>
    </>
  );
}
