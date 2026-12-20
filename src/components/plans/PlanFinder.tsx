"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Loader2, Sparkles } from "lucide-react";
import { conditions, getCondition } from "@/data/conditions";
import { pricing, planPrice, perMeal, serviceAreas, withGst, defaultArea, type AreaId } from "@/config/pricing";
import { requestMealPlan } from "@/lib/services";
import { formatINR, cn } from "@/lib/format";
import { DietMark, IntegrationNotice } from "@/components/ui/misc";
import { CHOOSE_PLAN_EVENT, type ChoosePlanDetail } from "./PlanPricing";

type DietPref = "veg" | "egg" | "non-veg";
type Commit = "try" | "habit" | "full";

const commitOptions: { id: Commit; title: string; text: string; plan: string }[] = [
  { id: "try", title: "Try it first", text: "See how a week of planned meals feels.", plan: "7-day" },
  { id: "habit", title: "Build a habit", text: "Two weeks, with a dietitian review.", plan: "15-day" },
  { id: "full", title: "Go all in", text: "A full month, reviewed every 15 days.", plan: "30-day" },
];

const steps = ["Your goal", "Food type", "Your area", "Your pace", "Your plan"];

export function PlanFinder() {
  const params = useSearchParams();
  const initialCondition = getCondition(params.get("condition") ?? "")?.id ?? "";

  const [step, setStep] = useState(initialCondition ? 1 : 0);
  const [condition, setCondition] = useState(initialCondition);
  const [diet, setDiet] = useState<DietPref | "">("");
  const [area, setArea] = useState<AreaId>(defaultArea);
  const [commit, setCommit] = useState<Commit | "">("");
  const [planOverride, setPlanOverride] = useState<string | null>(null);

  const [form, setForm] = useState({ name: "", phone: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "not-connected" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // "Choose plan" buttons on the pricing cards jump straight to the summary.
  useEffect(() => {
    const onChoose = (e: Event) => {
      const { planId, area: a } = (e as CustomEvent<ChoosePlanDetail>).detail;
      setPlanOverride(planId);
      setArea(a);
      setCondition((c) => c || "general-wellness");
      setDiet((d) => d || "veg");
      setCommit((c) => c || (commitOptions.find((o) => o.plan === planId)?.id ?? "full"));
      setStep(4);
    };
    window.addEventListener(CHOOSE_PLAN_EVENT, onChoose);
    return () => window.removeEventListener(CHOOSE_PLAN_EVENT, onChoose);
  }, []);

  const planId = planOverride ?? commitOptions.find((o) => o.id === commit)?.plan ?? "30-day";
  const plan = pricing.plans.find((p) => p.id === planId)!;
  const price = planPrice(plan, area);
  const totals = withGst(price);
  const areaInfo = serviceAreas.find((a) => a.id === area)!;
  const cond = getCondition(condition);

  const canNext = [Boolean(condition), Boolean(diet), Boolean(area), Boolean(commit)][step] ?? true;
  const go = (n: number) => setStep(Math.max(0, Math.min(4, n)));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, "").slice(-10))) errs.phone = "Enter a valid 10-digit mobile number.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("sending");
    const res = await requestMealPlan({ planId, area, conditionId: condition, customer: { name: form.name.trim(), phone: form.phone } });
    if (res.status === "ok") setStatus("done");
    else if (res.status === "not-connected") setStatus("not-connected");
    else {
      setStatus("error");
      setErrorMsg(res.message);
    }
  }

  return (
    <div className="overflow-hidden rounded-[36px] border border-line bg-white shadow-soft">
      {/* progress */}
      <div className="border-b border-line px-6 py-5 sm:px-10">
        <ol className="flex items-center gap-2 sm:gap-4">
          {steps.map((s, i) => (
            <li key={s} className="flex flex-1 items-center gap-2">
              <button
                type="button"
                onClick={() => i < step && go(i)}
                disabled={i > step}
                aria-current={i === step ? "step" : undefined}
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-full text-xs font-bold transition md:size-8",
                  i < step && "bg-brand-500 text-white",
                  i === step && "bg-ink text-white",
                  i > step && "bg-line text-ink-mute",
                )}
              >
                {i < step ? <Check className="size-4" strokeWidth={3} aria-hidden /> : i + 1}
                <span className="sr-only">{s}</span>
              </button>
              <span className={cn("hidden text-sm font-medium md:block", i === step ? "text-ink" : "text-ink-mute")}>{s}</span>
              {i < steps.length - 1 && <span className={cn("h-px flex-1", i < step ? "bg-brand-400" : "bg-line")} />}
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-ink-mute md:hidden" aria-live="polite">
          Step {step + 1} of {steps.length} · <span className="font-semibold text-ink">{steps[step]}</span>
        </p>
      </div>

      <div className="min-h-[460px] p-6 sm:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {step === 0 && (
              <fieldset>
                <legend className="font-display text-2xl font-bold sm:text-3xl">What would you like support with?</legend>
                <p className="mt-2 text-ink-mute">Choose the closest match. Your dietitian will go into detail.</p>
                <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {conditions.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      aria-pressed={condition === c.id}
                      onClick={() => {
                        setCondition(c.id);
                        go(1);
                      }}
                      className={cn(
                        "rounded-2xl border p-4 text-left transition",
                        condition === c.id ? "border-brand-500 bg-brand-50 ring-4 ring-brand-500/10" : "border-line hover:border-ink/25",
                      )}
                    >
                      <span className="font-semibold">{c.name}</span>
                      <span className="mt-1 block text-sm text-ink-mute">{c.focus.join(" · ")}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 1 && (
              <fieldset>
                <legend className="font-display text-2xl font-bold sm:text-3xl">How do you eat?</legend>
                <p className="mt-2 text-ink-mute">We&apos;ll build your chart from dishes that fit.</p>
                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {(
                    [
                      ["veg", "Vegetarian", "Includes vegan options"],
                      ["egg", "Eggetarian", "Vegetarian plus eggs"],
                      ["non-veg", "Non-vegetarian", "Chicken, fish and eggs"],
                    ] as const
                  ).map(([id, title, text]) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={diet === id}
                      onClick={() => {
                        setDiet(id);
                        go(2);
                      }}
                      className={cn(
                        "rounded-2xl border p-5 text-left transition",
                        diet === id ? "border-brand-500 bg-brand-50 ring-4 ring-brand-500/10" : "border-line hover:border-ink/25",
                      )}
                    >
                      <DietMark diet={id} />
                      <span className="mt-4 block text-lg font-semibold">{title}</span>
                      <span className="text-sm text-ink-mute">{text}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 2 && (
              <fieldset>
                <legend className="font-display text-2xl font-bold sm:text-3xl">Where should we deliver?</legend>
                <p className="mt-2 text-ink-mute">The 30-day price depends on your area.</p>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {serviceAreas.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      aria-pressed={area === a.id}
                      onClick={() => {
                        setArea(a.id);
                        go(3);
                      }}
                      className={cn(
                        "flex items-start justify-between gap-4 rounded-2xl border p-5 text-left transition",
                        area === a.id ? "border-brand-500 bg-brand-50 ring-4 ring-brand-500/10" : "border-line hover:border-ink/25",
                      )}
                    >
                      <span>
                        <span className="block text-lg font-semibold">{a.name}</span>
                        <span className="text-sm text-ink-mute">{a.region}</span>
                      </span>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold",
                          a.status === "live" ? "bg-brand-100 text-brand-700" : "bg-[#fdf1dc] text-[#94590b]",
                        )}
                      >
                        {a.status === "live" ? "Delivering now" : "Coming soon"}
                      </span>
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 3 && (
              <fieldset>
                <legend className="font-display text-2xl font-bold sm:text-3xl">How would you like to start?</legend>
                <p className="mt-2 text-ink-mute">You can extend or renew any plan later.</p>
                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {commitOptions.map((o) => {
                    const p = pricing.plans.find((x) => x.id === o.plan)!;
                    return (
                      <button
                        key={o.id}
                        type="button"
                        aria-pressed={commit === o.id}
                        onClick={() => {
                          setCommit(o.id);
                          setPlanOverride(null);
                          go(4);
                        }}
                        className={cn(
                          "rounded-2xl border p-5 text-left transition",
                          commit === o.id ? "border-brand-500 bg-brand-50 ring-4 ring-brand-500/10" : "border-line hover:border-ink/25",
                        )}
                      >
                        <span className="block text-lg font-semibold">{o.title}</span>
                        <span className="mt-1 block text-sm text-ink-mute">{o.text}</span>
                        <span className="mt-4 block font-display text-xl font-bold tabular-nums">
                          {formatINR(planPrice(p, area))} <span className="text-sm font-medium text-ink-mute">/ {p.days} days</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {step === 4 && (
              <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-700">
                    <Sparkles className="size-4" aria-hidden /> Your match
                  </p>
                  <h3 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{plan.name}</h3>
                  <p className="mt-2 text-lg text-ink-soft">
                    {cond?.name} · {diet === "veg" ? "Vegetarian" : diet === "egg" ? "Eggetarian" : "Non-vegetarian"} · {areaInfo.name}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {pricing.plans.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPlanOverride(p.id)}
                        aria-pressed={p.id === planId}
                        className={cn(
                          "rounded-full px-4 py-2 text-sm font-semibold transition",
                          p.id === planId ? "bg-ink text-white" : "bg-cream ring-1 ring-line hover:ring-ink/25",
                        )}
                      >
                        {p.days} days
                      </button>
                    ))}
                  </div>

                  <ul className="mt-8 space-y-3">
                    {plan.includes.map((i) => (
                      <li key={i} className="flex gap-3">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                          <Check className="size-3" strokeWidth={3} aria-hidden />
                        </span>
                        {i}
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-8 space-y-2 rounded-2xl bg-cream p-5 text-[15px]">
                    <div className="flex justify-between">
                      <dt className="text-ink-soft">{plan.days}-day plan</dt>
                      <dd className="tabular-nums">{formatINR(totals.subtotal)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-ink-soft">GST ({pricing.gstPercent}%)</dt>
                      <dd className="tabular-nums">{formatINR(totals.gst)}</dd>
                    </div>
                    <div className="flex justify-between border-t border-line pt-2 font-semibold">
                      <dt>Total</dt>
                      <dd className="tabular-nums">{formatINR(totals.total)}</dd>
                    </div>
                    <p className="pt-1 text-xs text-ink-mute">≈ {formatINR(perMeal(plan, area))} a meal before GST</p>
                  </dl>
                </div>

                <div>
                  {status === "not-connected" || status === "done" ? (
                    <div className="h-full rounded-3xl bg-brand-50 p-6 sm:p-8">
                      <h4 className="font-display text-2xl font-bold">
                        {status === "done" ? "Request received" : "Almost there"}
                      </h4>
                      {status === "not-connected" ? (
                        <IntegrationNotice className="mt-4">
                          Online plan sign-up isn&apos;t connected on the website yet, so <b>your request has not been sent
                          and nothing has been charged.</b> To start this plan now, book your consultation or subscribe in
                          the FitKhao app.
                        </IntegrationNotice>
                      ) : (
                        <p className="mt-3 text-ink-soft">Our team will call {form.phone} to schedule your consultation.</p>
                      )}
                      <p className="mt-6 text-sm font-semibold text-ink">Every plan starts with a consultation:</p>
                      <div className="mt-3 flex flex-col gap-3">
                        <Link href={`/consult?goal=${condition}`} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-500 px-6 font-semibold text-white hover:bg-brand-600">
                          Book my consultation <ArrowRight className="size-4" aria-hidden />
                        </Link>
                        <button type="button" onClick={() => setStatus("idle")} className="text-sm font-semibold text-brand-700 hover:underline">
                          Edit details
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={submit} noValidate className="rounded-3xl border border-line p-6 sm:p-8">
                      <h4 className="font-display text-xl font-bold">Start with a dietitian call</h4>
                      <p className="mt-1 text-sm text-ink-mute">
                        Share your details and we&apos;ll call to schedule your consultation. No payment is taken at this step.
                      </p>
                      <div className="mt-6 space-y-4">
                        <div>
                          <label htmlFor="pf-name" className="mb-1.5 block text-sm font-medium">Full name</label>
                          <input
                            id="pf-name"
                            className="field"
                            autoComplete="name"
                            value={form.name}
                            aria-invalid={!!errors.name}
                            aria-describedby={errors.name ? "pf-name-err" : undefined}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                          />
                          {errors.name && <p id="pf-name-err" className="mt-1.5 text-sm text-red-600">{errors.name}</p>}
                        </div>
                        <div>
                          <label htmlFor="pf-phone" className="mb-1.5 block text-sm font-medium">Mobile number</label>
                          <div className="flex">
                            <span className="grid place-items-center rounded-l-2xl border border-r-0 border-line bg-cream px-4 text-ink-mute">+91</span>
                            <input
                              id="pf-phone"
                              className="field rounded-l-none"
                              inputMode="numeric"
                              autoComplete="tel-national"
                              maxLength={10}
                              value={form.phone}
                              aria-invalid={!!errors.phone}
                              aria-describedby={errors.phone ? "pf-phone-err" : undefined}
                              onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })}
                            />
                          </div>
                          {errors.phone && <p id="pf-phone-err" className="mt-1.5 text-sm text-red-600">{errors.phone}</p>}
                        </div>
                      </div>
                      {status === "error" && <p className="mt-4 text-sm text-red-600" role="alert">{errorMsg}</p>}
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-brand-500 font-semibold text-white transition hover:bg-brand-600 disabled:opacity-60"
                      >
                        {status === "sending" ? <Loader2 className="size-5 animate-spin" aria-hidden /> : null}
                        {status === "sending" ? "Sending…" : "Find My Meal Plan"}
                      </button>
                      <p className="mt-3 text-center text-xs text-ink-mute">
                        {areaInfo.status === "coming-soon" ? "We'll contact you when we launch in your area." : "Delivering in your area now."}
                      </p>
                    </form>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {step < 4 && (
        <div className="flex items-center justify-between border-t border-line px-6 py-4 sm:px-10">
          <button
            type="button"
            onClick={() => go(step - 1)}
            disabled={step === 0}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-ink-soft hover:bg-ink/5 disabled:invisible"
          >
            <ArrowLeft className="size-4" aria-hidden /> Back
          </button>
          <button
            type="button"
            onClick={() => go(step + 1)}
            disabled={!canNext}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:opacity-30"
          >
            Next <ArrowRight className="size-4" aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
