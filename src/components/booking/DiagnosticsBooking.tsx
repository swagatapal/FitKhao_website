"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Droplet,
  FlaskConical,
  Home,
  Plus,
  Search,
  SearchX,
  Trash2,
  Utensils,
  X,
} from "lucide-react";
import { diagnosticTests, testCategories, collectionSlots, pricesIndicative, type DiagnosticTest } from "@/data/diagnostics";
import { serviceAreas } from "@/config/pricing";
import { bookDiagnostics } from "@/lib/services";
import { useToday } from "@/lib/useClient";
import { formatINR, nextDays, dayLabel, longDate, isoDate, cn } from "@/lib/format";
import { IntegrationNotice } from "@/components/ui/misc";
import { AppBadges } from "@/components/layout/AppBadges";
import { ChoiceCard, Field, PaymentPlaceholder, PhoneInput, validPhone } from "./shared";

function TestRow({ t, selected, onToggle }: { t: DiagnosticTest; selected: boolean; onToggle: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <li className={cn("rounded-3xl border bg-white transition", selected ? "border-brand-500 ring-4 ring-brand-500/10" : "border-line")}>
      <div className="flex items-start gap-4 p-5">
        <span className="hidden size-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 sm:grid">
          <FlaskConical className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold leading-snug">{t.name}</h3>
            {t.popular && <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[11px] font-bold text-brand-700">Popular</span>}
          </div>
          <p className="mt-1 text-sm text-ink-mute">{t.about}</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-soft">
            <li className="inline-flex items-center gap-1.5">
              <Droplet className="size-3.5 text-brand-600" aria-hidden /> {t.sample}
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Utensils className="size-3.5 text-brand-600" aria-hidden /> {t.fasting ? "Fasting required" : "No fasting"}
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5 text-brand-600" aria-hidden /> Report in ~{t.reportHours}h
            </li>
            {t.homeCollection && (
              <li className="inline-flex items-center gap-1.5">
                <Home className="size-3.5 text-brand-600" aria-hidden /> Home collection
              </li>
            )}
          </ul>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="-my-2 mt-1 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
          >
            {t.parameters.length} {t.parameters.length === 1 ? "parameter" : "parameters"}
            <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} aria-hidden />
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="flex flex-wrap gap-1.5 overflow-hidden pt-3"
              >
                {t.parameters.map((p) => (
                  <li key={p} className="rounded-full bg-cream px-2.5 py-1 text-xs ring-1 ring-line">
                    {p}
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-3">
          <span className="font-display text-lg font-bold tabular-nums">{formatINR(t.price)}</span>
          <button
            type="button"
            onClick={onToggle}
            aria-pressed={selected}
            aria-label={selected ? `Remove ${t.name}` : `Add ${t.name}`}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition",
              selected ? "bg-brand-500 text-white" : "border border-brand-500/40 bg-brand-50 text-brand-700 hover:bg-brand-500 hover:text-white",
            )}
          >
            {selected ? <CheckCircle2 className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
            {selected ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </li>
  );
}

export function DiagnosticsBooking() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [selected, setSelected] = useState<string[]>([]);
  const [stage, setStage] = useState<"browse" | "book" | "result">("browse");

  const [collection, setCollection] = useState<"home" | "lab">("home");
  const [date, setDate] = useState<Date | null>(null);
  const today = useToday();
  const days = useMemo(() => (today ? nextDays(7, today) : []), [today]);
  const [slot, setSlot] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", age: "", gender: "", line1: "", area: serviceAreas[0].name, pincode: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pay, setPay] = useState("upi");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "not-connected" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");


  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return diagnosticTests.filter(
      (t) =>
        (cat === "All" || t.category === cat) &&
        (!q || `${t.name} ${t.short ?? ""} ${t.category} ${t.parameters.join(" ")}`.toLowerCase().includes(q)),
    );
  }, [query, cat]);

  const chosen = diagnosticTests.filter((t) => selected.includes(t.id));
  const total = chosen.reduce((n, t) => n + t.price, 0);
  const needsFasting = chosen.some((t) => t.fasting);
  const homeOk = chosen.every((t) => t.homeCollection);
  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!date || !slot) errs.slot = "Choose a date and time slot.";
    if (form.name.trim().length < 2) errs.name = "Please enter the patient's name.";
    if (!validPhone(form.phone)) errs.phone = "Enter a valid 10-digit mobile number.";
    if (!form.age || +form.age < 1 || +form.age > 110) errs.age = "Enter the patient's age.";
    if (collection === "home") {
      if (form.line1.trim().length < 5) errs.line1 = "Enter the collection address.";
      if (!/^\d{6}$/.test(form.pincode)) errs.pincode = "Enter a 6-digit PIN code.";
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("sending");
    const res = await bookDiagnostics({
      testIds: selected,
      collection,
      date: isoDate(date!),
      slot,
      customer: { name: form.name.trim(), phone: form.phone, age: +form.age, gender: form.gender || undefined },
      address: collection === "home" ? { line1: form.line1, area: form.area, pincode: form.pincode } : undefined,
    });
    if (res.status === "error") {
      setStatus("error");
      setErrorMsg(res.message);
      return;
    }
    setStatus(res.status);
    setStage("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (stage === "result") {
    const confirmed = status === "ok";
    return (
      <div className="mx-auto max-w-3xl rounded-[36px] border border-line bg-white p-6 shadow-soft sm:p-10" role="status">
        <div className={cn("grid size-14 place-items-center rounded-full", confirmed ? "bg-brand-500 text-white" : "bg-[#fdf1dc] text-[#94590b]")}>
          {confirmed ? <CheckCircle2 className="size-7" aria-hidden /> : <Clock className="size-7" aria-hidden />}
        </div>
        <h2 className="mt-6 font-display text-3xl font-bold">{confirmed ? "Your test is booked" : "Booking not completed yet"}</h2>
        {!confirmed && (
          <IntegrationNotice className="mt-5">
            Diagnostic booking on the website isn&apos;t connected yet. <b>No slot has been reserved and you have not been
            charged.</b> Book the same tests in the FitKhao app to confirm a collection slot.
          </IntegrationNotice>
        )}
        <dl className="mt-8 space-y-3 rounded-3xl bg-cream p-6">
          {chosen.map((t) => (
            <div key={t.id} className="flex justify-between gap-4 text-[15px]">
              <dt>{t.name}</dt>
              <dd className="tabular-nums">{formatINR(t.price)}</dd>
            </div>
          ))}
          <div className="flex justify-between border-t border-line pt-3 font-semibold">
            <dt>Total{pricesIndicative && " (indicative)"}</dt>
            <dd className="tabular-nums">{formatINR(total)}</dd>
          </div>
          <p className="pt-2 text-sm text-ink-soft">
            {collection === "home" ? "Home collection" : "Lab visit"} · {date ? longDate(date) : ""}, {slot}
          </p>
        </dl>
        {!confirmed && <AppBadges className="mt-8" />}
        <button type="button" onClick={() => setStage("book")} className="mt-8 text-sm font-semibold text-brand-700 hover:underline">
          Back to booking
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <div className="min-w-0">
        {stage === "browse" ? (
          <>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink-mute" aria-hidden />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tests, e.g. HbA1c, thyroid, vitamin D"
                aria-label="Search tests"
                className="field h-13 rounded-full pl-12"
              />
            </div>
            <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto" role="tablist" aria-label="Test categories">
              {["All", ...testCategories].map((c) => (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={cat === c}
                  onClick={() => setCat(c)}
                  className={cn(
                    "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition",
                    cat === c ? "bg-ink text-white" : "bg-white text-ink-soft ring-1 ring-line hover:text-ink",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
            <p className="mt-6 text-sm text-ink-mute" aria-live="polite">
              <b className="text-ink">{results.length}</b> tests
            </p>
            {results.length === 0 ? (
              <div className="mt-4 flex flex-col items-center rounded-[28px] border border-dashed border-line bg-white px-6 py-16 text-center">
                <SearchX className="size-8 text-brand-600" aria-hidden />
                <h3 className="mt-4 font-display text-xl font-bold">No tests found</h3>
                <p className="mt-2 text-ink-mute">Try another name, or ask your dietitian which tests you need.</p>
              </div>
            ) : (
              <ul className="mt-4 space-y-3">
                {results.map((t) => (
                  <TestRow key={t.id} t={t} selected={selected.includes(t.id)} onToggle={() => toggle(t.id)} />
                ))}
              </ul>
            )}
          </>
        ) : (
          <form id="dx-form" onSubmit={submit} noValidate className="space-y-8 rounded-[32px] border border-line bg-white p-6 sm:p-8">
            <button type="button" onClick={() => setStage("browse")} className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-ink">
              <ArrowLeft className="size-4" aria-hidden /> Change tests
            </button>

            <fieldset>
              <legend className="font-display text-xl font-bold">Sample collection</legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <ChoiceCard selected={collection === "home"} onClick={() => setCollection("home")} disabled={!homeOk} className="flex gap-4 p-4">
                  <Home className="mt-0.5 size-5 text-brand-600" aria-hidden />
                  <span>
                    <span className="block font-semibold">Home collection</span>
                    <span className="text-sm text-ink-mute">{homeOk ? "A phlebotomist visits you" : "Not available for all selected tests"}</span>
                  </span>
                </ChoiceCard>
                <ChoiceCard selected={collection === "lab"} onClick={() => setCollection("lab")} className="flex gap-4 p-4">
                  <Building2 className="mt-0.5 size-5 text-brand-600" aria-hidden />
                  <span>
                    <span className="block font-semibold">Visit partner lab</span>
                    <span className="text-sm text-ink-mute">Lab address shared on confirmation</span>
                  </span>
                </ChoiceCard>
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-display text-xl font-bold">Date and time</legend>
              {needsFasting && <p className="mt-1 text-sm text-[#94590b]">Some tests need 8–12 hours of fasting. Morning slots work best.</p>}
              <div className="no-scrollbar -mx-1 mt-4 flex gap-2 overflow-x-auto px-1">
                {days.map((d) => {
                  const sel = date?.toDateString() === d.toDateString();
                  return (
                    <button
                      key={d.toISOString()}
                      type="button"
                      aria-pressed={sel}
                      onClick={() => setDate(d)}
                      className={cn("flex h-[68px] w-[62px] shrink-0 flex-col items-center justify-center rounded-2xl border transition", sel ? "border-ink bg-ink text-white" : "border-line hover:border-ink/30")}
                    >
                      <span className={cn("text-xs", sel ? "text-white/70" : "text-ink-mute")}>{dayLabel(d)}</span>
                      <span className="font-display text-lg font-bold">{d.getDate()}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {collectionSlots.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={slot === s}
                    onClick={() => setSlot(s)}
                    className={cn("rounded-full border px-4 py-2 text-sm font-medium transition", slot === s ? "border-brand-500 bg-brand-500 text-white" : "border-line hover:border-ink/30")}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {errors.slot && <p className="mt-2 text-sm text-red-600">{errors.slot}</p>}
            </fieldset>

            <fieldset className="space-y-5">
              <legend className="font-display text-xl font-bold">Patient details</legend>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="dx-name" label="Full name" error={errors.name}>
                  <input id="dx-name" className="field" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={!!errors.name} aria-describedby={errors.name ? "dx-name-err" : undefined} />
                </Field>
                <Field id="dx-phone" label="Mobile number" error={errors.phone}>
                  <PhoneInput id="dx-phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} invalid={!!errors.phone} />
                </Field>
                <Field id="dx-age" label="Age" error={errors.age}>
                  <input id="dx-age" inputMode="numeric" className="field" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value.replace(/\D/g, "").slice(0, 3) })} aria-invalid={!!errors.age} aria-describedby={errors.age ? "dx-age-err" : undefined} />
                </Field>
                <Field id="dx-gender" label="Gender" optional>
                  <select id="dx-gender" className="field" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
                    <option value="">Prefer not to say</option>
                    <option>Female</option>
                    <option>Male</option>
                    <option>Other</option>
                  </select>
                </Field>
              </div>
              {collection === "home" && (
                <div className="grid gap-5 sm:grid-cols-[2fr_1fr]">
                  <Field id="dx-line1" label="Collection address" error={errors.line1}>
                    <input id="dx-line1" className="field" autoComplete="street-address" placeholder="House, street, landmark" value={form.line1} onChange={(e) => setForm({ ...form, line1: e.target.value })} aria-invalid={!!errors.line1} aria-describedby={errors.line1 ? "dx-line1-err" : undefined} />
                  </Field>
                  <Field id="dx-pin" label="PIN code" error={errors.pincode}>
                    <input id="dx-pin" inputMode="numeric" maxLength={6} className="field" autoComplete="postal-code" value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/\D/g, "") })} aria-invalid={!!errors.pincode} aria-describedby={errors.pincode ? "dx-pin-err" : undefined} />
                  </Field>
                  <Field id="dx-area" label="Area">
                    <select id="dx-area" className="field" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })}>
                      {serviceAreas.map((a) => (
                        <option key={a.id}>{a.name}</option>
                      ))}
                    </select>
                  </Field>
                </div>
              )}
            </fieldset>

            <PaymentPlaceholder value={pay} onChange={setPay} />
            {status === "error" && <p className="text-sm text-red-600" role="alert">{errorMsg}</p>}
          </form>
        )}
      </div>

      {/* phones: keep the basket reachable while browsing a long list */}
      {stage === "browse" && chosen.length > 0 && (
        <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
          <a
            href="#dx-basket"
            className="flex h-14 items-center justify-between gap-3 rounded-full bg-ink pl-5 pr-2 text-white shadow-float"
          >
            <span className="min-w-0 truncate text-sm">
              <b className="font-semibold">{chosen.length} test{chosen.length > 1 ? "s" : ""}</b>
              <span className="text-white/70"> · {formatINR(total)}</span>
            </span>
            <span className="inline-flex h-10 shrink-0 items-center rounded-full bg-brand-500 px-5 text-sm font-semibold">Review</span>
          </a>
        </div>
      )}

      {/* basket */}
      <aside id="dx-basket" className="scroll-mt-24 lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-[28px] border border-line bg-white p-5 shadow-soft sm:rounded-[32px] sm:p-6">
          <h2 className="font-display text-xl font-bold">Your tests</h2>
          {chosen.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-line p-6 text-center">
              <FlaskConical className="mx-auto size-7 text-brand-400" aria-hidden />
              <p className="mt-3 text-sm text-ink-mute">Add tests to book a collection slot. No meal plan needed.</p>
            </div>
          ) : (
            <ul className="mt-5 divide-y divide-line">
              {chosen.map((t) => (
                <li key={t.id} className="flex items-center justify-between gap-3 py-3">
                  <span className="text-[15px] leading-snug">{t.short ?? t.name}</span>
                  <span className="flex items-center gap-2">
                    <span className="tabular-nums">{formatINR(t.price)}</span>
                    <button type="button" onClick={() => toggle(t.id)} className="grid size-10 place-items-center sm:size-8 rounded-full text-ink-mute hover:bg-ink/5 hover:text-ink" aria-label={`Remove ${t.name}`}>
                      {stage === "browse" ? <X className="size-4" aria-hidden /> : <Trash2 className="size-4" aria-hidden />}
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-5 flex items-baseline justify-between border-t border-line pt-5">
            <span className="text-ink-soft">Total</span>
            <span className="font-display text-2xl font-bold tabular-nums">{formatINR(total)}</span>
          </div>
          {pricesIndicative && (
            <p className="mt-1 text-xs text-ink-mute">Indicative prices. The final price depends on the partner lab and is confirmed before payment.</p>
          )}
          {stage === "browse" ? (
            <button
              type="button"
              disabled={chosen.length === 0}
              onClick={() => {
                if (!homeOk) setCollection("lab");
                setStage("book");
                window.scrollTo({ top: document.getElementById("tests")?.offsetTop ?? 0, behavior: "smooth" });
              }}
              className="mt-6 h-14 w-full rounded-full bg-brand-500 font-semibold text-white transition hover:bg-brand-600 disabled:opacity-40"
            >
              Book {chosen.length > 0 ? `${chosen.length} test${chosen.length > 1 ? "s" : ""}` : "a test"}
            </button>
          ) : (
            <button
              type="submit"
              form="dx-form"
              disabled={status === "sending" || chosen.length === 0}
              className="mt-6 h-14 w-full rounded-full bg-brand-500 font-semibold text-white transition hover:bg-brand-600 disabled:opacity-40"
            >
              {status === "sending" ? "Processing…" : `Pay ${formatINR(total)} & book`}
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
