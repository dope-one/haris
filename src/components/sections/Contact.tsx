import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Magnetic } from "../primitives/Magnetic";
import { Counter } from "../primitives/Counter";
import { ArrowUpRight, CheckIcon, ShieldIcon } from "../primitives/Icons";

const SPEND_BANDS = [
  "Under $5k / mo",
  "$5k – $25k / mo",
  "$25k – $100k / mo",
  "$100k+ / mo",
  "Not sure yet",
];

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className="relative scroll-mt-24 py-12 sm:py-20">
      <div className="container-x">
        <div className="glass-strong relative overflow-hidden rounded-5xl p-7 sm:p-10 lg:p-14">
          {/* aura */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-lime/15 blur-[120px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#3a7bff]/10 blur-[130px]" />

          <div className="relative grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            {/* Pitch */}
            <div className="flex flex-col">
              <span className="eyebrow w-fit">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                Free cost audit
              </span>
              <h2 className="mt-6 text-balance text-4xl font-medium leading-[1.02] tracking-tight text-bone-50 sm:text-5xl lg:text-6xl">
                See what you&apos;re
                <br />
                <span className="font-serif italic text-lime">overpaying</span> in 7 days.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-bone-300">
                Send us a little context and we&apos;ll come back with a no-obligation
                breakdown of where your token spend is leaking — and the three
                fastest ways to stop it.
              </p>

              <ul className="mt-8 flex flex-col gap-3.5">
                {[
                  "Line-item map of spend by feature & prompt",
                  "Projected savings with quality guardrails",
                  "A prioritized 30-day action plan — yours to keep",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-bone-200">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime/15">
                      <CheckIcon className="h-3.5 w-3.5 text-lime" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex items-center gap-3 pt-10 text-sm text-bone-400">
                <ShieldIcon className="h-5 w-5 text-bone-300" />
                <span>
                  We run in your cloud. No data leaves your environment.
                </span>
              </div>
            </div>

            {/* Form */}
            <div className="relative">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="thanks"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="glass flex h-full min-h-[26rem] flex-col items-center justify-center rounded-4xl p-8 text-center"
                  >
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-lime text-ink-950">
                      <CheckIcon className="h-8 w-8" />
                    </span>
                    <h3 className="mt-6 text-2xl font-medium text-bone-50">
                      Request received.
                    </h3>
                    <p className="mt-3 max-w-sm text-bone-300">
                      We&apos;ll be in touch within one business day to schedule your
                      audit. Keep an eye on your inbox.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="glass flex flex-col gap-4 rounded-4xl p-6 sm:p-7"
                  >
                    <Field label="Name" htmlFor="name">
                      <input
                        id="name"
                        name="name"
                        required
                        autoComplete="name"
                        placeholder="Jordan Vega"
                        className="input"
                      />
                    </Field>
                    <Field label="Work email" htmlFor="email">
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="jordan@company.com"
                        className="input"
                      />
                    </Field>
                    <Field label="Company" htmlFor="company">
                      <input
                        id="company"
                        name="company"
                        placeholder="Company, Inc."
                        className="input"
                      />
                    </Field>
                    <Field label="Monthly AI spend" htmlFor="spend">
                      <div className="relative">
                        <select id="spend" name="spend" className="input appearance-none pr-10" defaultValue="">
                          <option value="" disabled>
                            Select a range
                          </option>
                          {SPEND_BANDS.map((b) => (
                            <option key={b} value={b} className="bg-ink-850">
                              {b}
                            </option>
                          ))}
                        </select>
                        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-bone-400">
                          ▾
                        </span>
                      </div>
                    </Field>
                    <Field label="What are you building? (optional)" htmlFor="message">
                      <textarea
                        id="message"
                        name="message"
                        rows={3}
                        placeholder="A support copilot on GPT-4o, ~2M calls/mo…"
                        className="input resize-none"
                      />
                    </Field>

                    <Magnetic strength={0.2}>
                      <button type="submit" className="btn-primary group mt-1 w-full">
                        Request my free audit
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </Magnetic>
                    <p className="text-center text-xs text-bone-400">
                      No spam. No sales pressure. Just the numbers.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="relative mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-white/8 pt-8 text-center">
            <Trust value={<Counter to={120} suffix="M+" />} label="tokens optimized monthly" />
            <span className="hidden h-8 w-px bg-white/10 sm:block" />
            <Trust value={<Counter to={67} suffix="%" />} label="average spend removed" />
            <span className="hidden h-8 w-px bg-white/10 sm:block" />
            <Trust value={<Counter to={0} />} label="quality regressions shipped" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="flex flex-col gap-2">
      <span className="label-mono">{label}</span>
      {children}
    </label>
  );
}

function Trust({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-semibold text-bone-50">
        {value}
      </div>
      <div className="mt-0.5 label-mono">{label}</div>
    </div>
  );
}
