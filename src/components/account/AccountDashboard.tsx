"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck2,
  ChevronRight,
  CreditCard,
  FlaskConical,
  HelpCircle,
  LayoutDashboard,
  MapPin,
  Package,
  Plus,
  Salad,
  Stethoscope,
  UserRound,
  Pencil,
} from "lucide-react";
import { previewAccount as acc } from "@/data/account-preview";
import { getDish } from "@/data/menu";
import { getCondition } from "@/data/conditions";
import { diagnosticTests } from "@/data/diagnostics";
import { pricing } from "@/config/pricing";
import { site } from "@/config/site";
import { formatINR, cn } from "@/lib/format";
import { IntegrationNotice } from "@/components/ui/misc";
import { AppBadges } from "@/components/layout/AppBadges";

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "profile", label: "Personal info", icon: UserRound },
  { id: "plan", label: "Meal plan", icon: Salad },
  { id: "orders", label: "Orders", icon: Package },
  { id: "consultations", label: "Consultations", icon: Stethoscope },
  { id: "tests", label: "Diagnostic tests", icon: FlaskConical },
  { id: "addresses", label: "Saved addresses", icon: MapPin },
  { id: "payments", label: "Payment history", icon: CreditCard },
  { id: "support", label: "Support", icon: HelpCircle },
] as const;
type Tab = (typeof tabs)[number]["id"];

const statusTone = (s: string) =>
  /delivered|completed|ready/i.test(s)
    ? "bg-brand-100 text-brand-700"
    : /cancel/i.test(s)
      ? "bg-red-50 text-red-700"
      : /out for|prepar|scheduled/i.test(s)
        ? "bg-[#fdf1dc] text-[#94590b]"
        : "bg-line text-ink-soft";

function Status({ s }: { s: string }) {
  return <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", statusTone(s))}>{s}</span>;
}

function Card({ title, action, children, className }: { title: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("min-w-0 rounded-[28px] border border-line bg-white p-4 sm:p-6", className)}>
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="font-display text-lg font-bold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function AccountDashboard() {
  const [tab, setTab] = useState<Tab>("overview");
  const plan = pricing.plans.find((p) => p.id === acc.plan.planId)!;

  const planCard = (
    <Card title="Today's meals" action={<button type="button" onClick={() => setTab("plan")} className="text-sm font-semibold text-brand-700 hover:underline">View plan</button>}>
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
        {acc.plan.today.map((m) => {
          const d = getDish(m.slug);
          if (!d) return null;
          return (
            <li key={m.time} className="flex items-center gap-3 rounded-2xl bg-cream p-2.5">
              <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-brand-800">
                <Image src={d.image} alt="" fill sizes="56px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-ink-mute">{m.time}</p>
                <p className="truncate text-sm font-semibold">{d.name}</p>
                <Status s={m.status} />
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );

  const content: Record<Tab, React.ReactNode> = {
    overview: (
      <div className="space-y-5">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-[28px] bg-brand-900 p-6 text-white md:col-span-2">
            <p className="text-sm text-brand-300">Active plan</p>
            <p className="mt-1 font-display text-2xl font-bold">{plan.name}</p>
            <p className="text-sm text-white/70">{getCondition(acc.profile.category)?.name} · {acc.profile.diet}</p>
            <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/15">
              <div className="h-full rounded-full bg-brand-400" style={{ width: `${acc.plan.progress * 100}%` }} />
            </div>
            <div className="mt-2 flex justify-between text-sm text-white/70">
              <span>{acc.plan.startedOn}</span>
              <span>Next review: {acc.plan.nextReview}</span>
            </div>
          </div>
          <div className="rounded-[28px] bg-brand-100 p-6">
            <CalendarCheck2 className="size-6 text-brand-700" aria-hidden />
            <p className="mt-4 text-sm text-ink-soft">Next consultation</p>
            <p className="font-display text-lg font-bold">{acc.consultations[0].date.replace("Upcoming · ", "")}</p>
            <p className="text-sm text-ink-mute">with {acc.consultations[0].with}</p>
          </div>
        </div>
        {planCard}
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { label: "Order food", href: "/menu", icon: Package },
            { label: "Book a consultation", href: "/consult", icon: Stethoscope },
            { label: "Book a test", href: "/diagnostics", icon: FlaskConical },
          ].map((a) => (
            <Link key={a.href} href={a.href} className="group flex items-center gap-4 rounded-[24px] border border-line bg-white p-5 transition hover:border-brand-300 hover:shadow-soft">
              <span className="grid size-11 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                <a.icon className="size-5" aria-hidden />
              </span>
              <span className="flex-1 font-semibold">{a.label}</span>
              <ChevronRight className="size-5 text-ink-mute transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          ))}
        </div>
      </div>
    ),
    profile: (
      <Card title="Personal information" action={<button type="button" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700"><Pencil className="size-4" aria-hidden /> Edit</button>}>
        <dl className="grid gap-5 sm:grid-cols-2">
          {[
            ["Name", acc.profile.name],
            ["Mobile", acc.profile.phone],
            ["Email", acc.profile.email],
            ["Age", String(acc.profile.age)],
            ["Height", acc.profile.height],
            ["Weight", acc.profile.weight],
            ["Nutrition category", getCondition(acc.profile.category)?.name ?? ""],
            ["Food preference", acc.profile.diet],
          ].map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-cream p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-ink-mute">{k}</dt>
              <dd className="mt-1 font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </Card>
    ),
    plan: (
      <div className="space-y-5">
        <Card title={plan.name}>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["Progress", acc.plan.startedOn],
              ["Dietitian", acc.plan.dietitian],
              ["Next review", acc.plan.nextReview],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-cream p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-mute">{k}</p>
                <p className="mt-1 font-semibold">{v}</p>
              </div>
            ))}
          </div>
          <ul className="mt-5 flex flex-wrap gap-2">
            {plan.includes.map((i) => (
              <li key={i} className="rounded-full bg-brand-50 px-3 py-1 text-sm text-brand-800">{i}</li>
            ))}
          </ul>
        </Card>
        {planCard}
      </div>
    ),
    orders: (
      <Card title="Food orders">
        <ul className="divide-y divide-line">
          {acc.orders.map((o) => {
            const items = o.items.map(getDish).filter((d) => !!d);
            const total = items.reduce((n, d) => n + d.price, 0);
            return (
              <li key={o.id} className="flex flex-wrap items-center gap-4 py-4">
                <div className="flex -space-x-3">
                  {items.map((d) => (
                    <div key={d.slug} className="relative size-12 overflow-hidden rounded-xl bg-brand-800 ring-2 ring-white">
                      <Image src={d.image} alt="" fill sizes="48px" className="object-cover" />
                    </div>
                  ))}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{items.map((d) => d.name).join(", ")}</p>
                  <p className="text-sm text-ink-mute">{o.id} · {o.date}</p>
                </div>
                <span className="font-semibold tabular-nums">{formatINR(total)}</span>
                <Status s={o.status} />
              </li>
            );
          })}
        </ul>
      </Card>
    ),
    consultations: (
      <Card title="Consultation bookings" action={<Link href="/consult" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700"><Plus className="size-4" aria-hidden /> Book</Link>}>
        <ul className="divide-y divide-line">
          {acc.consultations.map((c) => (
            <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div>
                <p className="font-semibold">{c.date}</p>
                <p className="text-sm text-ink-mute">{c.with} · {c.mode}</p>
              </div>
              <Status s={c.status} />
            </li>
          ))}
        </ul>
      </Card>
    ),
    tests: (
      <Card title="Diagnostic test bookings" action={<Link href="/diagnostics" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700"><Plus className="size-4" aria-hidden /> Book</Link>}>
        <ul className="divide-y divide-line">
          {acc.tests.map((t) => (
            <li key={t.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div>
                <p className="font-semibold">{t.tests.map((id) => diagnosticTests.find((x) => x.id === id)?.short ?? id).join(", ")}</p>
                <p className="text-sm text-ink-mute">{t.id} · {t.date}</p>
              </div>
              <Status s={t.status} />
            </li>
          ))}
        </ul>
      </Card>
    ),
    addresses: (
      <Card title="Saved addresses" action={<button type="button" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700"><Plus className="size-4" aria-hidden /> Add</button>}>
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
          {acc.addresses.map((a) => (
            <li key={a.label} className="rounded-2xl border border-line p-4">
              <p className="flex items-center gap-2 font-semibold">
                <MapPin className="size-4 text-brand-600" aria-hidden /> {a.label}
                {a.isDefault && <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[11px] font-bold text-brand-700">Default</span>}
              </p>
              <p className="mt-2 text-sm text-ink-soft">{a.text}</p>
            </li>
          ))}
        </ul>
      </Card>
    ),
    payments: (
      <Card title="Payment history">
        <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <table className="w-full min-w-[460px] text-left text-sm sm:text-[15px]">
          <caption className="sr-only">Payment history</caption>
          <thead>
            <tr className="border-b border-line text-sm text-ink-mute">
              <th scope="col" className="py-3 font-medium">Date</th>
              <th scope="col" className="py-3 font-medium">For</th>
              <th scope="col" className="hidden py-3 font-medium sm:table-cell">Method</th>
              <th scope="col" className="py-3 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {acc.payments.map((p, i) => (
              <tr key={i} className="border-b border-line last:border-0">
                <td className="py-3 text-ink-mute">{p.date}</td>
                <td className="py-3">{p.text}</td>
                <td className="hidden py-3 text-ink-mute sm:table-cell">{p.method}</td>
                <td className="py-3 text-right font-semibold tabular-nums">{formatINR(p.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </Card>
    ),
    support: (
      <div className="grid gap-5 md:grid-cols-2">
        <Card title="Talk to us">
          <p className="text-ink-soft">Questions about an order, your plan or a booking? Message our team in the FitKhao app.</p>
          {site.contact.phone && <p className="mt-3 font-semibold">{site.contact.phone}</p>}
          <AppBadges className="mt-5" />
        </Card>
        <Card title="Help topics">
          <ul className="divide-y divide-line">
            {["Change or pause my meal plan", "Reschedule a consultation", "Where is my order?", "Upload my reports"].map((t) => (
              <li key={t}>
                <Link href="/#faq" className="flex items-center justify-between py-3 font-medium hover:text-brand-700">
                  {t} <ChevronRight className="size-4 text-ink-mute" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    ),
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="min-w-0">
        <div className="flex items-center gap-3 rounded-[24px] bg-white p-4 shadow-soft">
          <span className="grid size-12 place-items-center rounded-full bg-brand-500 font-display text-lg font-bold text-white">Y</span>
          <div>
            <p className="font-semibold">{acc.profile.name}</p>
            <p className="text-sm text-ink-mute">Preview account</p>
          </div>
        </div>
        <nav aria-label="Account" className="no-scrollbar -mx-5 mt-4 flex gap-1 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:px-0">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              aria-current={tab === t.id ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-medium transition",
                tab === t.id ? "bg-ink text-white" : "text-ink-soft hover:bg-white hover:text-ink",
              )}
            >
              <t.icon className="size-[18px]" aria-hidden />
              {t.label}
            </button>
          ))}
        </nav>
      </aside>
      <div className="min-w-0">
        <IntegrationNotice className="mb-6">
          You&apos;re viewing a <b>preview with sample data</b>. Sign-in on the website isn&apos;t connected yet. Your real
          orders, plan and bookings are in the FitKhao app.
        </IntegrationNotice>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
            {content[tab]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
