import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { SectionHeading } from "../primitives/SectionHeading";

const STEPS = [
  {
    n: "01",
    title: "Audit & trace",
    duration: "Week 1",
    body: "We instrument your stack and trace every call — mapping spend to features, prompts, and customers. You get a line-item breakdown of where the money actually goes, usually within days.",
  },
  {
    n: "02",
    title: "Model the savings",
    duration: "Week 1–2",
    body: "We model each opportunity — caching, retrieval, routing — against your real traffic and hand you a prioritized plan with projected savings and quality guardrails before we touch code.",
  },
  {
    n: "03",
    title: "Engineer the layer",
    duration: "Week 2–5",
    body: "We build the optimization layer into your product: semantic cache, RAG pipelines, and n8n orchestration — shipped incrementally behind flags, with eval gates protecting quality.",
  },
  {
    n: "04",
    title: "Monitor & compound",
    duration: "Ongoing",
    body: "Dashboards, budgets, and alerts go live. As traffic grows, the savings compound instead of the bill. We stay on to tune thresholds and capture new wins.",
  },
];

export function Method() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  return (
    <section id="method" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="The method"
          title={
            <>
              A 30-day path to a{" "}
              <span className="text-bone-400">lighter, faster</span> AI stack
            </>
          }
          description="Fixed scope, fixed timeline, no rip-and-replace. We work inside your repo and your cloud — you keep everything we build."
        />

        <div ref={ref} className="relative mt-16 pl-2 sm:pl-0">
          {/* track */}
          <div className="absolute left-[1.05rem] top-2 h-[calc(100%-1rem)] w-px bg-white/10 sm:left-1/2 sm:-translate-x-1/2" />
          {/* progress */}
          <motion.div
            style={{ scaleY }}
            className="absolute left-[1.05rem] top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-lime to-lime-deep sm:left-1/2 sm:-translate-x-1/2"
          />

          <div className="flex flex-col gap-10 sm:gap-16">
            {STEPS.map((s, i) => (
              <Step key={s.n} step={s} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({
  step,
  index,
}: {
  step: (typeof STEPS)[number];
  index: number;
}) {
  const left = index % 2 === 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative pl-12 sm:w-1/2 sm:pl-0 ${
        left ? "sm:pr-16 sm:text-right" : "sm:ml-auto sm:pl-16"
      }`}
    >
      {/* node */}
      <span
        className={`absolute left-[0.55rem] top-1 grid h-5 w-5 place-items-center rounded-full border border-lime/40 bg-ink-900 sm:left-auto ${
          left ? "sm:-right-[0.6rem]" : "sm:-left-[0.6rem]"
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-lime" />
      </span>

      <div className="glass rounded-3xl p-6 sm:p-7">
        <div
          className={`flex items-baseline gap-3 ${
            left ? "sm:justify-end" : ""
          }`}
        >
          <span className="font-display text-3xl font-semibold text-lime">
            {step.n}
          </span>
          <span className="label-mono">{step.duration}</span>
        </div>
        <h3 className="mt-3 text-2xl font-medium tracking-tight text-bone-50">
          {step.title}
        </h3>
        <p className="mt-3 text-[0.98rem] leading-relaxed text-bone-300">
          {step.body}
        </p>
      </div>
    </motion.div>
  );
}
