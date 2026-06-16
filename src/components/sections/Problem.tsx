import { motion } from "framer-motion";
import { Reveal, StaggerGroup } from "../primitives/Reveal";
import { fadeUp } from "../../lib/motion";

const SYMPTOMS = [
  {
    stat: "60–80%",
    text: "of LLM calls are near-duplicates that never needed to hit the model.",
  },
  {
    stat: "12×",
    text: "context bloat — whole documents stuffed into prompts when a paragraph would do.",
  },
  {
    stat: "Linear",
    text: "cost curve — every new user multiplies spend instead of amortizing it.",
  },
];

export function Problem() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              The quiet leak
            </span>
            <h2 className="mt-6 text-4xl font-medium leading-[1.04] tracking-tight text-bone-50 sm:text-5xl">
              Your AI feature works.{" "}
              <span className="text-bone-400">
                The invoice is what keeps you up at night.
              </span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-bone-300">
              Most teams ship the model first and think about economics later. By
              the time finance asks questions, the prompt is a 6,000-token monolith
              and every request pays full price — again and again, for answers you
              already computed.
            </p>
          </Reveal>

          <StaggerGroup className="flex flex-col gap-4" gap={0.12}>
            {SYMPTOMS.map((s) => (
              <motion.div
                key={s.stat}
                variants={fadeUp}
                className="group glass flex items-center gap-6 rounded-3xl p-6 transition-colors duration-300 hover:border-white/15 sm:gap-8 sm:p-7"
              >
                <div className="font-display text-4xl font-semibold tracking-tight text-lime sm:text-5xl">
                  {s.stat}
                </div>
                <p className="text-base leading-relaxed text-bone-200 sm:text-lg">
                  {s.text}
                </p>
              </motion.div>
            ))}
            <Reveal delay={0.1}>
              <p className="px-1 pt-2 font-serif text-xl italic text-bone-300">
                None of this shows up in a demo. All of it shows up on the bill.
              </p>
            </Reveal>
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
