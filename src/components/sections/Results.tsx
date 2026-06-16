import { motion } from "framer-motion";
import { SectionHeading } from "../primitives/SectionHeading";
import { StaggerGroup } from "../primitives/Reveal";
import { Counter } from "../primitives/Counter";
import { fadeUp } from "../../lib/motion";
import { ArrowUpRight } from "../primitives/Icons";

const CASES = [
  {
    tag: "B2B SaaS · Support copilot",
    headline: "From $41k to $12k a month — same answers, happier users.",
    body: "A semantic cache plus a retrieval rewrite cut redundant calls and prompt size. Latency dropped, deflection rose.",
    metrics: [
      { v: "71%", l: "cost reduction" },
      { v: "2.9×", l: "faster replies" },
    ],
  },
  {
    tag: "Marketplace · Listing generation",
    headline: "10× the listings, flat AI spend.",
    body: "We moved bulk generation to a small-model cascade orchestrated in n8n, escalating to a frontier model only on low-confidence output.",
    metrics: [
      { v: "−88%", l: "cost / listing" },
      { v: "0", l: "quality regressions" },
    ],
  },
  {
    tag: "Fintech · Document Q&A",
    headline: "Grounded answers, audit-ready, half the tokens.",
    body: "Reranking and context compression shrank prompts dramatically while citations made every answer traceable for compliance.",
    metrics: [
      { v: "−83%", l: "prompt tokens" },
      { v: "99.2%", l: "answer accuracy" },
    ],
  },
];

export function Results() {
  return (
    <section id="results" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Outcomes"
          title={
            <>
              The bill goes down.{" "}
              <span className="text-bone-400">The product gets better.</span>
            </>
          }
          description="A snapshot of what changes once the optimization layer is live. Figures are representative of typical engagements."
        />

        {/* Headline metric band */}
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { to: 67, suffix: "%", label: "Average token spend removed" },
            { to: 71, suffix: "%", label: "Median cache hit rate" },
            { to: 3.2, suffix: "x", decimals: 1, label: "Throughput per dollar" },
            { to: 30, suffix: " days", label: "To first measurable saving" },
          ].map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-3xl p-6"
            >
              <div className="font-display text-4xl font-semibold tracking-tight text-bone-50 sm:text-5xl">
                <Counter to={m.to} suffix={m.suffix} decimals={m.decimals ?? 0} />
              </div>
              <div className="mt-2 text-sm text-bone-300">{m.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Case studies */}
        <StaggerGroup className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3" gap={0.1}>
          {CASES.map((c) => (
            <motion.article
              key={c.tag}
              variants={fadeUp}
              className="group glass flex flex-col justify-between rounded-4xl p-7 transition-colors duration-300 hover:border-white/16"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="label-mono">{c.tag}</span>
                  <ArrowUpRight className="h-4 w-4 text-bone-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime" />
                </div>
                <h3 className="mt-5 text-xl font-medium leading-snug tracking-tight text-bone-50">
                  {c.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bone-300">
                  {c.body}
                </p>
              </div>
              <div className="mt-7 flex gap-8 border-t border-white/8 pt-5">
                {c.metrics.map((m) => (
                  <div key={m.l}>
                    <div className="font-display text-2xl font-semibold text-lime">
                      {m.v}
                    </div>
                    <div className="mt-0.5 label-mono">{m.l}</div>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
