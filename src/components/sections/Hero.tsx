import { motion } from "framer-motion";
import { Magnetic } from "../primitives/Magnetic";
import { Counter } from "../primitives/Counter";
import { ArrowUpRight, SparkIcon } from "../primitives/Icons";
import { EASE } from "../../lib/motion";
import { SpendVisual } from "./SpendVisual";

const word = {
  hidden: { opacity: 0, y: "100%" },
  show: (i: number) => ({
    opacity: 1,
    y: "0%",
    transition: { duration: 0.9, ease: EASE, delay: 0.25 + i * 0.07 },
  }),
};

function Line({ words, startIndex = 0, accent }: { words: string[]; startIndex?: number; accent?: boolean }) {
  return (
    <span className="block overflow-hidden pb-[0.12em]">
      {words.map((w, i) => (
        <span key={i} className="inline-flex overflow-hidden">
          <motion.span
            custom={startIndex + i}
            variants={word}
            className={accent ? "font-serif italic text-lime" : undefined}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative pt-32 sm:pt-36 lg:pt-44">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="eyebrow"
            >
              <SparkIcon className="h-3.5 w-3.5 text-lime" />
              AI cost-engineering studio
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="show"
              className="mt-6 font-display text-[3.1rem] font-medium leading-[0.96] tracking-tightest text-bone-50 sm:text-7xl lg:text-[5.4rem]"
            >
              <Line words={["Spend", "less", "on", "AI."]} startIndex={0} />
              <Line words={["Ship", "more"]} startIndex={4} />
              <Line words={["intelligence."]} startIndex={6} accent />
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-bone-300"
            >
              We re-engineer how your product talks to large language models —
              semantic caching, retrieval (RAG) context, and n8n orchestration —
              to quietly remove <span className="text-bone-50">40–70% of your token bill</span> without
              touching output quality.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 1.05 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Magnetic strength={0.3}>
                <a href="#contact" className="btn-primary group">
                  Get a free cost audit
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
              <a href="#services" className="btn-ghost">
                See how it works
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, ease: EASE, delay: 1.3 }}
              className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6"
            >
              <Stat value={<Counter to={67} suffix="%" />} label="Avg. token cost cut" />
              <span className="hidden h-9 w-px bg-white/10 sm:block" />
              <Stat value={<Counter to={3.2} decimals={1} suffix="x" />} label="Faster median response" />
              <span className="hidden h-9 w-px bg-white/10 sm:block" />
              <Stat value={<><Counter to={120} suffix="M+" /></>} label="Tokens optimized / mo" />
            </motion.div>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.5 }}
            className="relative"
          >
            <SpendVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl font-medium text-bone-50 sm:text-4xl">
        {value}
      </div>
      <div className="mt-1 label-mono">{label}</div>
    </div>
  );
}
