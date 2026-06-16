import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "../primitives/SectionHeading";
import { PlusIcon } from "../primitives/Icons";

const FAQS = [
  {
    q: "Will optimizing for cost hurt our output quality?",
    a: "No — that's the whole point of our guardrails. Every change ships behind an automated eval suite tuned to your use case. If a prompt rewrite or cache rule moves quality metrics, it never reaches production. We optimize spend at constant or better quality, and we prove it with numbers.",
  },
  {
    q: "Do we have to hand over our data or models?",
    a: "Never. We work inside your cloud and your repository. Caches, vector stores, and orchestration all run in your environment — we don't proxy your traffic through us or store your data. You keep full ownership of everything we build.",
  },
  {
    q: "How fast do we see savings?",
    a: "The audit surfaces quick wins in the first week, and most teams see a measurable drop on the bill within 30 days as the first caching and retrieval changes go live. Savings then compound as traffic grows.",
  },
  {
    q: "We're already on a cheap model. Is there anything left to save?",
    a: "Usually a lot. Model price is only one lever — redundant calls, oversized context, and missing caching often waste more than model choice ever could. We routinely cut spend on stacks that already switched to smaller models.",
  },
  {
    q: "What does an engagement cost, and how is it priced?",
    a: "We start with a fixed-fee audit so you see the opportunity before committing further. Implementation is scoped to a fixed timeline, and ongoing optimization can be retainer- or savings-based. Most engagements pay for themselves within the first billing cycle.",
  },
  {
    q: "Does this work with our framework — LangChain, custom, or otherwise?",
    a: "Yes. The optimization layer is framework-agnostic and plugs in at the call boundary. Whether you're on OpenAI, Anthropic, Bedrock, open models, LangChain, or hand-rolled clients, the same levers apply.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="Questions"
            title={
              <>
                The things teams ask{" "}
                <span className="text-bone-400">before they say yes</span>
              </>
            }
            description="Still unsure? A 20-minute call answers most of it — and the cost audit answers the rest."
          />

          <div className="flex flex-col">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className="border-b border-white/10">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-lg font-medium text-bone-50 sm:text-xl">
                      {f.q}
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-lime/40 bg-lime/15 text-lime"
                          : "border-white/12 text-bone-300"
                      }`}
                    >
                      <PlusIcon className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-7 text-[0.98rem] leading-relaxed text-bone-300">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
