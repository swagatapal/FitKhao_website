"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/store/cart";
import { placeFoodOrder } from "@/lib/services";
import { formatINR, cn } from "@/lib/format";
import { DietMark, IntegrationNotice } from "@/components/ui/misc";
import { AppBadges } from "@/components/layout/AppBadges";
import { QtyStepper } from "./QtyStepper";
import { ChoiceCard, Field, PaymentPlaceholder, PhoneInput, validPhone } from "@/components/booking/shared";
import { serviceAreas } from "@/config/pricing";

const slots = ["As soon as possible", "Lunch · 12:30 – 1:30 PM", "Evening · 5:00 – 6:00 PM", "Dinner · 8:00 – 9:00 PM"];
const liveAreas = serviceAreas.filter((a) => a.status === "live");

export function Checkout() {
  const { lines, subtotal, savings, setQty, remove, ready, clear } = useCart();
  const [slot, setSlot] = useState(slots[0]);
  const [pay, setPay] = useState("upi");
  const [form, setForm] = useState({ name: "", phone: "", line1: "", landmark: "", area: liveAreas[0]?.name ?? "", pincode: "", notes: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "not-connected" | "ok" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  if (!ready) {
    return <div className="h-[420px] animate-pulse rounded-[32px] bg-white" aria-busy="true" />;
  }

  if (status === "ok") {
    return (
      <div className="mx-auto max-w-xl rounded-[36px] bg-white p-10 text-center shadow-soft" role="status">
        <h2 className="font-display text-3xl font-bold">Order placed</h2>
        <p className="mt-3 text-ink-soft">We&apos;ll send updates to +91 {form.phone}.</p>
        <Link href="/menu" className="mt-8 inline-flex h-12 items-center rounded-full bg-brand-500 px-6 font-semibold text-white">Order more</Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-[36px] border border-dashed border-line bg-white px-6 py-20 text-center">
        <span className="grid size-20 place-items-center rounded-full bg-brand-100 text-brand-600">
          <ShoppingBag className="size-8" aria-hidden />
        </span>
        <h2 className="mt-6 font-display text-2xl font-bold">Your cart is empty</h2>
        <p className="mt-2 max-w-sm text-ink-mute">Add a salad, a ramen bowl or a wrap. Single dishes don&apos;t need a subscription.</p>
        <Link href="/menu" className="mt-8 inline-flex h-12 items-center rounded-full bg-brand-500 px-6 font-semibold text-white hover:bg-brand-600">
          Explore Food
        </Link>
      </div>
    );
  }

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = "Please enter your name.";
    if (!validPhone(form.phone)) errs.phone = "Enter a valid 10-digit mobile number.";
    if (form.line1.trim().length < 5) errs.line1 = "Enter your delivery address.";
    if (!/^\d{6}$/.test(form.pincode)) errs.pincode = "Enter a 6-digit PIN code.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`co-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    const res = await placeFoodOrder({
      items: lines.map((l) => ({ dishId: l.dish.id, quantity: l.qty })),
      customer: { name: form.name.trim(), phone: form.phone },
      address: { line1: form.line1, landmark: form.landmark, area: form.area, pincode: form.pincode },
      slot,
      notes: form.notes,
    });
    if (res.status === "ok") {
      clear();
      setStatus("ok");
    } else if (res.status === "not-connected") setStatus("not-connected");
    else {
      setStatus("error");
      setErrorMsg(res.message);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="grid grid-cols-[minmax(0,1fr)] gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
      <div className="space-y-6">
        <section className="rounded-[28px] border border-line bg-white p-5 sm:rounded-[32px] sm:p-8" aria-labelledby="co-items">
          <div className="flex items-center justify-between">
            <h2 id="co-items" className="font-display text-xl font-bold">Your order</h2>
            <Link href="/menu" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline">
              <ArrowLeft className="size-4" aria-hidden /> Add more
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-line">
            {lines.map(({ dish, qty, total }) => (
              <li key={dish.slug} className="flex items-center gap-3 py-4 sm:gap-4">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-brand-800 sm:size-20">
                  <Image src={dish.image} alt="" fill sizes="80px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="flex items-start gap-2 font-semibold leading-snug">
                    <DietMark diet={dish.diet} className="mt-0.5" />
                    <Link href={`/menu/${dish.slug}`} className="hover:underline">{dish.name}</Link>
                  </p>
                  <p className="mt-0.5 text-sm text-ink-mute">
                    {formatINR(dish.price)} each{dish.nutrition && ` · ${dish.nutrition.kcal} kcal`}
                  </p>
                  <div className="mt-2 flex items-center gap-3 sm:hidden">
                    <QtyStepper value={qty} onChange={(n) => setQty(dish.slug, n)} label={dish.name} size="sm" />
                  </div>
                </div>
                <div className="hidden sm:block">
                  <QtyStepper value={qty} onChange={(n) => setQty(dish.slug, n)} label={dish.name} size="sm" />
                </div>
                <span className="shrink-0 text-right font-semibold tabular-nums sm:w-20">{formatINR(total)}</span>
                <button type="button" onClick={() => remove(dish.slug)} className="-mr-2 grid size-10 shrink-0 place-items-center rounded-full text-ink-mute hover:bg-ink/5 hover:text-ink sm:mr-0 sm:size-9" aria-label={`Remove ${dish.name}`}>
                  <Trash2 className="size-4" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[28px] border border-line bg-white p-5 sm:rounded-[32px] sm:p-8" aria-labelledby="co-addr">
          <h2 id="co-addr" className="font-display text-xl font-bold">Delivery details</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field id="co-name" label="Full name" error={errors.name}>
              <input id="co-name" className="field" autoComplete="name" value={form.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "co-name-err" : undefined} />
            </Field>
            <Field id="co-phone" label="Mobile number" error={errors.phone}>
              <PhoneInput id="co-phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} invalid={!!errors.phone} />
            </Field>
            <div className="sm:col-span-2">
              <Field id="co-line1" label="Address" error={errors.line1}>
                <input id="co-line1" className="field" autoComplete="street-address" placeholder="House / flat, street" value={form.line1} onChange={set("line1")} aria-invalid={!!errors.line1} aria-describedby={errors.line1 ? "co-line1-err" : undefined} />
              </Field>
            </div>
            <Field id="co-landmark" label="Landmark" optional>
              <input id="co-landmark" className="field" value={form.landmark} onChange={set("landmark")} />
            </Field>
            <div className="grid grid-cols-[1.3fr_1fr] gap-3">
              <Field id="co-area" label="Area">
                <select id="co-area" className="field" value={form.area} onChange={set("area")}>
                  {liveAreas.map((a) => (
                    <option key={a.id}>{a.name}</option>
                  ))}
                </select>
              </Field>
              <Field id="co-pincode" label="PIN code" error={errors.pincode}>
                <input id="co-pincode" inputMode="numeric" maxLength={6} className="field" autoComplete="postal-code" value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/\D/g, "") })} aria-invalid={!!errors.pincode} aria-describedby={errors.pincode ? "co-pincode-err" : undefined} />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field id="co-notes" label="Cooking or delivery notes" optional>
                <input id="co-notes" className="field" placeholder="e.g. less spicy, call on arrival" value={form.notes} onChange={set("notes")} />
              </Field>
            </div>
          </div>

          <fieldset className="mt-8">
            <legend className="mb-3 flex items-center gap-2 text-sm font-semibold">
              <Clock className="size-4 text-brand-600" aria-hidden /> Delivery time
            </legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {slots.map((s) => (
                <ChoiceCard key={s} selected={slot === s} onClick={() => setSlot(s)} className="px-4 py-3 text-sm font-medium">
                  {s}
                </ChoiceCard>
              ))}
            </div>
          </fieldset>
        </section>

        <section className="rounded-[28px] border border-line bg-white p-5 sm:rounded-[32px] sm:p-8">
          <PaymentPlaceholder value={pay} onChange={setPay} />
        </section>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-[28px] border border-line bg-white p-5 shadow-soft sm:rounded-[32px] sm:p-8">
          <h2 className="font-display text-xl font-bold">Bill summary</h2>
          <dl className="mt-5 space-y-3 text-[15px]">
            <div className="flex justify-between">
              <dt className="text-ink-soft">Item total</dt>
              <dd className="tabular-nums">{formatINR(subtotal)}</dd>
            </div>
            {savings > 0 && (
              <div className="flex justify-between text-brand-700">
                <dt>You save</dt>
                <dd className="tabular-nums">{formatINR(savings)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-ink-soft">Delivery & taxes</dt>
              <dd className="text-ink-mute">Calculated on confirmation</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 text-lg font-semibold">
              <dt>To pay</dt>
              <dd className="tabular-nums">{formatINR(subtotal)}+</dd>
            </div>
          </dl>

          {status === "not-connected" ? (
            <div className="mt-6 space-y-4">
              <IntegrationNotice>
                Online ordering on the website isn&apos;t connected yet. <b>Your order has not been placed and you have not
                been charged.</b> Your cart is saved. Order the same dishes in the FitKhao app.
              </IntegrationNotice>
              <AppBadges />
              <button type="button" onClick={() => setStatus("idle")} className="text-sm font-semibold text-brand-700 hover:underline">
                Back to checkout
              </button>
            </div>
          ) : (
            <>
              {status === "error" && <p className="mt-4 text-sm text-red-600" role="alert">{errorMsg}</p>}
              <button
                type="submit"
                disabled={status === "sending"}
                className={cn(
                  "mt-6 h-14 w-full rounded-full bg-brand-500 font-semibold text-white shadow-[0_8px_24px_-8px_rgb(87_156_69/0.7)] transition hover:bg-brand-600 disabled:opacity-60",
                )}
              >
                {status === "sending" ? "Placing order…" : "Place order"}
              </button>
              <p className="mt-3 text-center text-xs text-ink-mute">No subscription. One-time order.</p>
            </>
          )}
        </div>
      </aside>
    </form>
  );
}
