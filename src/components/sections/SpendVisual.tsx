import { motion } from "framer-motion";
import { Counter } from "../primitives/Counter";
import { CheckIcon } from "../primitives/Icons";

const bars = [
  { m: "Jan", before: 92, after: 88 },
  { m: "Feb", before: 96, after: 74 },
  { m: "Mar", before: 100, after: 61 },
  { m: "Apr", before: 98, after: 48 },
  { m: "May", before: 104, after: 39 },
  { m: "Jun", before: 108, after: 33 },
];

export function SpendVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* Glow plate */}
      <div className="absolute -inset-6 rounded-[2.5rem] bg-lime/10 blur-3xl" />

      {/* Main dashboard card */}
      <div className="glass-strong relative overflow-hidden rounded-4xl p-6 sm:p-7">
        <div className="flex items-center justify-between">
          <div>
            <div className="label-mono">Monthly token spend</div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-3xl font-semibold text-bone-50">
                $<Counter to={18.4} decimals={1} duration={2000} />k
              </span>
              <span className="rounded-full bg-lime/15 px-2 py-0.5 font-mono text-xs text-lime">
                ↓ 67%
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />
            <span className="font-mono text-[0.65rem] uppercase tracking-widest text-bone-300">
              live
            </span>
          </div>
        </div>

        {/* Bar chart */}
        <div className="mt-7 flex h-40 items-end justify-between gap-2.5">
          {bars.map((b, i) => (
            <div key={b.m} className="flex flex-1 flex-col items-center gap-2">
              <div className="relative flex h-32 w-full items-end justify-center">
                {/* before (ghost) */}
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: `${b.before}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-0 w-2.5 rounded-full bg-white/8"
                />
                {/* after (lime) */}
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: `${b.after}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.45 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-0 w-2.5 rounded-full bg-gradient-to-t from-lime-deep to-lime"
                />
              </div>
              <span className="font-mono text-[0.6rem] uppercase tracking-wider text-bone-400">
                {b.m}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-4 border-t border-white/8 pt-4">
          <Legend swatch="bg-white/15" label="Before" />
          <Legend swatch="bg-lime" label="After Tokenwise" />
        </div>
      </div>

      {/* Floating cache-hit chip */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="glass absolute -left-6 top-10 hidden rounded-2xl p-3.5 sm:block"
      >
        <div className="label-mono">Cache hit rate</div>
        <div className="mt-1 font-display text-2xl font-semibold text-lime">
          <Counter to={71} suffix="%" />
        </div>
      </motion.div>

      {/* Floating quality chip */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="glass absolute -right-5 bottom-12 hidden items-center gap-2.5 rounded-2xl p-3.5 sm:flex"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-lime/15">
          <CheckIcon className="h-4 w-4 text-lime" />
        </span>
        <div>
          <div className="text-sm font-medium text-bone-50">Quality held</div>
          <div className="label-mono">0 eval regressions</div>
        </div>
      </motion.div>
    </div>
  );
}

function Legend({ swatch, label }: { swatch: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`h-2.5 w-2.5 rounded-full ${swatch}`} />
      <span className="text-xs text-bone-300">{label}</span>
    </div>
  );
}
