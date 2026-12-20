import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { Logo } from "@/components/ui/misc";
import { AppBadges } from "./AppBadges";

const columns = [
  {
    title: "Eat",
    links: [
      { label: "Explore Food", href: "/menu" },
      { label: "Salads", href: "/menu?category=Salad" },
      { label: "Ramen bowls", href: "/menu?category=Ramen" },
      { label: "Wraps", href: "/menu?category=Wrap" },
      { label: "Your cart", href: "/cart" },
    ],
  },
  {
    title: "Plan",
    links: [
      { label: "Meal Plans", href: "/meal-plans" },
      { label: "Find my plan", href: "/meal-plans#finder" },
      { label: "Consult a Dietitian", href: "/consult" },
      { label: "Book a Test", href: "/diagnostics" },
    ],
  },
  {
    title: "FitKhao",
    links: [
      { label: "About Us", href: "/about" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "My Account", href: "/account" },
      { label: "FAQs", href: "/#faq" },
    ],
  },
];

export function Footer() {
  const { contact } = site;
  return (
    <footer className="relative overflow-hidden bg-brand-950 text-white">
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="container-x relative pt-20 pb-10">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/70">
              A nutrition platform with its own kitchen. Dietitian guidance, a personalised chart and fresh meals,
              built around your body.
            </p>
            <p className="mt-6 font-display text-2xl font-bold text-brand-300">{site.slogan}</p>
            <AppBadges tone="light" className="mt-8" />
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white/40">{col.title}</h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-white/80 transition hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white/40">Reach us</h3>
              <ul className="mt-5 space-y-3 text-white/80">
                <li className="flex gap-2.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden />
                  {contact.address}
                </li>
                {contact.phone && (
                  <li>
                    <a href={`tel:${contact.phone}`} className="flex gap-2.5 hover:text-white">
                      <Phone className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden />
                      {contact.phone}
                    </a>
                  </li>
                )}
                {contact.email && (
                  <li>
                    <a href={`mailto:${contact.email}`} className="flex gap-2.5 hover:text-white">
                      <Mail className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden />
                      {contact.email}
                    </a>
                  </li>
                )}
                <li className="text-sm text-white/50">Or message us in the FitKhao app.</li>
              </ul>
            </div>
          </div>
        </div>

        <div aria-hidden className="pointer-events-none mt-20 select-none font-display text-[22vw] font-extrabold leading-[0.8] tracking-[-0.06em] text-white/[0.04] lg:text-[15rem]">
          FitKhao
        </div>

        <div className="mt-8 space-y-4 border-t border-white/10 pt-8 text-sm text-white/50">
          <p className="max-w-4xl leading-relaxed">
            FitKhao provides dietary guidance and prepared meals. It does not diagnose, treat or cure any disease and
            is not a substitute for medical care. Our dietitians advise on food only and never change medication.
            Always follow your doctor&apos;s advice. Meals are cooked in our FSSAI-licensed kitchen.
          </p>
          <div className="flex flex-col justify-between gap-3 sm:flex-row">
            <p>© 2026 FitKhao. All rights reserved.</p>
            <p>Healthy Food. Happy You.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
