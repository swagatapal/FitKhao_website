"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, Clock, Phone, Video } from "lucide-react";
import { dietitians, consultationSlots, bookingWindowDays } from "@/data/people";
import { conditions, getCondition } from "@/data/conditions";
import { pricing } from "@/config/pricing";
import { bookConsultation } from "@/lib/services";
import { useToday } from "@/lib/useClient";
import { formatINR, nextDays, dayLabel, dateLabel, longDate, isoDate, cn } from "@/lib/format";
import { IntegrationNotice } from "@/components/ui/misc";
import { AppBadges } from "@/components/layout/AppBadges";
import { ChoiceCard, Field, PaymentPlaceholder, PhoneInput, Stepper, validEmail, validPhone } from "./shared";

const steps = ["Dietitian", "Date & time", "Your details", "Review & pay"];

export function ConsultationBooking() {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [dietitianId, setDietitianId] = useState(dietitians[0]?.id ?? "");
  const [mode, setMode] = useState<"video" | "phone">("video");
  const [date, setDate] = useState<Date | null>(null);
  const today = useToday();
  const days = useMemo(() => (today ? nextDays(bookingWindowDays, today) : []), [today]);
  const [slot, setSlot] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    age: "",
    goal: getCondition(params.get("goal") ?? "")?.id ?? "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pay, setPay] = useState("upi");
  const [agree, setAgree] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "not-connected" | "ok" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");


  const dietitian = dietitians.find((d) => d.id === dietitianId)!;
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  function validateDetails() {
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = "Please enter your full name.";
    if (!validPhone(form.phone)) errs.phone = "Enter a valid 10-digit mobile number.";
    if (!validEmail(form.email)) errs.email = "Enter a valid email address.";
    if (form.age && (+form.age < 1 || +form.age > 110)) errs.age = "Enter a valid age.";
    if (!form.goal) errs.goal = "Choose what you'd like help with.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!agree) {
      setErrors({ agree: "Please confirm to continue." });
      return;
    }
    setStatus("sending");
    const res = await bookConsultation({
      dietitianId,
      date: isoDate(date!),
      slot,
      mode,
      customer: { name: form.name.trim(), phone: form.phone, email: form.email || undefined, age: form.age ? +form.age : undefined, goal: form.goal, notes: form.notes },
    });
    if (res.status === "ok") setStatus("ok");
    else if (res.status === "not-connected") setStatus("not-connected");
    else {
      setStatus("error");
      setErrorMsg(res.message);
    }
  }

  if (status === "ok" || status === "not-connected") {
    const confirmed = status === "ok";
    return (
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-[36px] border border-line bg-white p-6 shadow-soft sm:p-10" role="status">
        <div className={cn("grid size-14 place-items-center rounded-full", confirmed ? "bg-brand-500 text-white" : "bg-[#fdf1dc] text-[#94590b]")}>
          {confirmed ? <CheckCircle2 className="size-7" aria-hidden /> : <Clock className="size-7" aria-hidden />}
        </div>
        <h2 className="mt-6 font-display text-3xl font-bold">{confirmed ? "Your consultation is booked" : "Booking not completed yet"}</h2>
        {confirmed ? (
          <p className="mt-3 text-ink-soft">We&apos;ve sent the details to +91 {form.phone}.</p>
        ) : (
          <IntegrationNotice className="mt-5">
            Online booking on the website isn&apos;t connected yet. <b>This slot has not been reserved and you have not been
            charged.</b> Book the same consultation in the FitKhao app, where it&apos;s confirmed instantly.
          </IntegrationNotice>
        )}
        <dl className="mt-8 grid gap-4 rounded-3xl bg-cream p-6 sm:grid-cols-2">
          {[
            ["Dietitian", dietitian.name],
            ["Mode", mode === "video" ? "Video call" : "Phone call"],
            ["Date", date ? longDate(date) : ""],
            ["Time", slot],
            ["For", getCondition(form.goal)?.name ?? ""],
            ["Fee", formatINR(pricing.consultation.fee)],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-ink-mute">{k}</dt>
              <dd className="mt-1 font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        {!confirmed && <AppBadges className="mt-8" />}
        <div className="mt-8 flex flex-wrap gap-4">
          <button type="button" onClick={() => setStatus("idle")} className="text-sm font-semibold text-brand-700 hover:underline">
            Back to booking
          </button>
          <Link href="/meal-plans" className="text-sm font-semibold text-brand-700 hover:underline">
            Explore meal plans
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[36px] border border-line bg-white shadow-soft">
      <div className="border-b border-line px-6 py-5 sm:px-10">
        <Stepper steps={steps} current={step} onJump={setStep} />
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-h-[480px] min-w-0 p-6 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
              {step === 0 && (
                <div className="space-y-8">
                  <fieldset>
                    <legend className="font-display text-2xl font-bold">Choose your dietitian</legend>
                    <div className="mt-5 grid gap-3">
                      {dietitians.map((d) => (
                        <ChoiceCard key={d.id} selected={dietitianId === d.id} onClick={() => setDietitianId(d.id)} className="flex w-full items-center gap-3 p-3.5 sm:gap-4 sm:p-4">
                          <Image src={d.photo} alt="" width={64} height={64} className="size-14 shrink-0 rounded-full object-cover sm:size-16" />
                          <span className="min-w-0">
                            <span className="block font-semibold">{d.name}</span>
                            <span className="block text-sm text-ink-mute">{d.role}</span>
                            <span className="block text-sm text-ink-mute">{d.languages.join(", ")}</span>
                            <span className="mt-1 block text-sm text-ink-soft">{d.specialities.join(" · ")}</span>
                          </span>
                        </ChoiceCard>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend className="font-display text-xl font-bold">How would you like to meet?</legend>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {(
                        [
                          ["video", Video, "Video call", "Share reports on screen"],
                          ["phone", Phone, "Phone call", "No video needed"],
                        ] as const
                      ).map(([id, Icon, title, text]) => (
                        <ChoiceCard key={id} selected={mode === id} onClick={() => setMode(id)} className="flex items-center gap-4 p-4">
                          <span className="grid size-11 place-items-center rounded-xl bg-brand-100 text-brand-700">
                            <Icon className="size-5" aria-hidden />
                          </span>
                          <span>
                            <span className="block font-semibold">{title}</span>
                            <span className="text-sm text-ink-mute">{text}</span>
                          </span>
                        </ChoiceCard>
                      ))}
                    </div>
                  </fieldset>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-8">
                  <fieldset>
                    <legend className="font-display text-2xl font-bold">Pick a date</legend>
                    <div className="no-scrollbar -mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-1">
                      {days.length === 0
                        ? Array.from({ length: 7 }, (_, i) => <div key={i} className="h-[76px] w-[68px] shrink-0 animate-pulse rounded-2xl bg-line/60" />)
                        : days.map((d) => {
                            const sel = date?.toDateString() === d.toDateString();
                            return (
                              <button
                                key={d.toISOString()}
                                type="button"
                                aria-pressed={sel}
                                onClick={() => {
                                  setDate(d);
                                  setSlot("");
                                }}
                                className={cn(
                                  "flex h-[76px] w-[68px] shrink-0 flex-col items-center justify-center rounded-2xl border transition",
                                  sel ? "border-ink bg-ink text-white" : "border-line hover:border-ink/30",
                                )}
                              >
                                <span className={cn("text-xs", sel ? "text-white/70" : "text-ink-mute")}>{dayLabel(d)}</span>
                                <span className="font-display text-lg font-bold">{d.getDate()}</span>
                                <span className={cn("text-[11px]", sel ? "text-white/70" : "text-ink-mute")}>{dateLabel(d).split(" ")[1]}</span>
                              </button>
                            );
                          })}
                    </div>
                  </fieldset>
                  <fieldset disabled={!date} className="disabled:opacity-40">
                    <legend className="font-display text-xl font-bold">Pick a time</legend>
                    {!date && <p className="mt-2 text-sm text-ink-mute">Choose a date first.</p>}
                    <div className="mt-4 space-y-5">
                      {Object.entries(consultationSlots).map(([part, list]) => (
                        <div key={part}>
                          <p className="mb-2 text-sm font-medium text-ink-mute">{part}</p>
                          <div className="flex flex-wrap gap-2">
                            {list.map((t) => (
                              <button
                                key={t}
                                type="button"
                                aria-pressed={slot === t}
                                onClick={() => setSlot(t)}
                                className={cn(
                                  "rounded-full border px-4 py-2 text-sm font-medium transition",
                                  slot === t ? "border-brand-500 bg-brand-500 text-white" : "border-line hover:border-ink/30",
                                )}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </fieldset>
                </div>
              )}

              {step === 2 && (
                <form
                  id="details"
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (validateDetails()) setStep(3);
                  }}
                  className="space-y-5"
                >
                  <h2 className="font-display text-2xl font-bold">Tell us about you</h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="c-name" label="Full name" error={errors.name}>
                      <input id="c-name" className="field" autoComplete="name" value={form.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "c-name-err" : undefined} />
                    </Field>
                    <Field id="c-phone" label="Mobile number" error={errors.phone}>
                      <PhoneInput id="c-phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} invalid={!!errors.phone} />
                    </Field>
                    <Field id="c-email" label="Email" optional error={errors.email}>
                      <input id="c-email" type="email" className="field" autoComplete="email" value={form.email} onChange={set("email")} aria-invalid={!!errors.email} />
                    </Field>
                    <Field id="c-age" label="Age" optional error={errors.age}>
                      <input id="c-age" inputMode="numeric" className="field" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value.replace(/\D/g, "").slice(0, 3) })} aria-invalid={!!errors.age} />
                    </Field>
                  </div>
                  <Field id="c-goal" label="What would you like help with?" error={errors.goal}>
                    <select id="c-goal" className="field" value={form.goal} onChange={set("goal")} aria-invalid={!!errors.goal}>
                      <option value="">Select a category</option>
                      {conditions.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field id="c-notes" label="Anything your dietitian should know?" optional hint="Medications, allergies, recent reports, food preferences.">
                    <textarea id="c-notes" rows={4} className="field resize-none" value={form.notes} onChange={set("notes")} />
                  </Field>
                </form>
              )}

              {step === 3 && (
                <form id="pay" onSubmit={submit} noValidate className="space-y-8">
                  <h2 className="font-display text-2xl font-bold">Review and pay</h2>
                  <dl className="divide-y divide-line rounded-2xl border border-line">
                    {[
                      ["Dietitian", `${dietitian.name} · ${mode === "video" ? "Video" : "Phone"}`, 0],
                      ["When", date ? `${longDate(date)}, ${slot}` : "", 1],
                      ["Name", `${form.name} · +91 ${form.phone}`, 2],
                      ["For", getCondition(form.goal)?.name ?? "", 2],
                    ].map(([k, v, s]) => (
                      <div key={k as string} className="flex items-center justify-between gap-4 px-5 py-4">
                        <dt className="text-sm text-ink-mute">{k}</dt>
                        <dd className="flex items-center gap-3 text-right font-medium">
                          {v}
                          <button type="button" onClick={() => setStep(s as number)} className="text-sm font-semibold text-brand-700 hover:underline">
                            Edit
                          </button>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <PaymentPlaceholder value={pay} onChange={setPay} />
                  <label className="flex gap-3 text-sm text-ink-soft">
                    <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 size-[18px] shrink-0 accent-brand-500" />
                    <span>
                      I understand my dietitian gives dietary guidance only, does not diagnose or change medication, and that I should keep following my doctor&apos;s advice.
                    </span>
                  </label>
                  {errors.agree && <p className="-mt-5 text-sm text-red-600">{errors.agree}</p>}
                  {status === "error" && <p className="text-sm text-red-600" role="alert">{errorMsg}</p>}
                </form>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* summary rail */}
        <aside className="border-t border-line bg-cream/60 p-6 sm:p-8 lg:border-l lg:border-t-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-mute">Your consultation</p>
          <div className="mt-4 flex items-center gap-3">
            <Image src={dietitian.photo} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
            <div>
              <p className="font-semibold">{dietitian.name}</p>
              <p className="text-sm text-ink-mute">{mode === "video" ? "Video call" : "Phone call"}</p>
            </div>
          </div>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex items-center gap-2.5">
              <CalendarDays className="size-4 text-brand-600" aria-hidden />
              {date ? longDate(date) : <span className="text-ink-mute">Date not selected</span>}
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="size-4 text-brand-600" aria-hidden />
              {slot || <span className="text-ink-mute">Time not selected</span>}
              <span className="text-ink-mute">· ~{pricing.consultation.durationMinutes} min</span>
            </li>
          </ul>
          <div className="mt-6 flex items-baseline justify-between border-t border-line pt-5">
            <span className="text-ink-soft">Consultation fee</span>
            <span className="font-display text-2xl font-bold tabular-nums">{formatINR(pricing.consultation.fee)}</span>
          </div>
          <p className="mt-1 text-xs text-ink-mute">Applicable taxes shown at payment. No meal plan required.</p>

          <div className="mt-8 flex gap-2">
            {step > 0 && (
              <button type="button" onClick={() => setStep(step - 1)} className="grid size-14 shrink-0 place-items-center rounded-full border border-line bg-white hover:border-ink/30" aria-label="Back">
                <ArrowLeft className="size-5" aria-hidden />
              </button>
            )}
            {step === 0 && (
              <button type="button" onClick={() => setStep(1)} className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-ink font-semibold text-white hover:bg-brand-800">
                Choose a time <ArrowRight className="size-4" aria-hidden />
              </button>
            )}
            {step === 1 && (
              <button type="button" disabled={!date || !slot} onClick={() => setStep(2)} className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-ink font-semibold text-white hover:bg-brand-800 disabled:opacity-30">
                Continue <ArrowRight className="size-4" aria-hidden />
              </button>
            )}
            {step === 2 && (
              <button type="submit" form="details" className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-ink font-semibold text-white hover:bg-brand-800">
                Review <ArrowRight className="size-4" aria-hidden />
              </button>
            )}
            {step === 3 && (
              <div className="flex-1">
                <SubmitButtonFor form="pay" loading={status === "sending"}>
                  Pay {formatINR(pricing.consultation.fee)} &amp; book
                </SubmitButtonFor>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

function SubmitButtonFor({ form, loading, children }: { form: string; loading: boolean; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      form={form}
      disabled={loading}
      className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 font-semibold text-white shadow-[0_8px_24px_-8px_rgb(87_156_69/0.7)] transition hover:bg-brand-600 disabled:opacity-60"
    >
      {loading ? "Processing…" : children}
    </button>
  );
}

