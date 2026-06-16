import { motion } from "framer-motion";
import { StaggerGroup } from "../primitives/Reveal";
import { fadeUp } from "../../lib/motion";
import { SectionHeading } from "../primitives/SectionHeading";

const QUOTES = [
  {
    quote:
      "They found 40% of our spend hiding in duplicate calls in the first week. The audit alone paid for the engagement.",
    name: "VP Engineering",
    org: "Series B SaaS",
    featured: true,
  },
  {
    quote:
      "Our prompts went from novels to sentences. Latency dropped and the finance team finally stopped flagging the AI line item.",
    name: "Staff Engineer",
    org: "Marketplace",
  },
  {
    quote:
      "The n8n routing layer is the thing I wish we'd built two years ago. Cheap models do the grunt work now.",
    name: "Head of AI",
    org: "Fintech",
  },
  {
    quote:
      "What sold me was the eval gates. We cut cost without a single quality regression reaching customers.",
    name: "CTO",
    org: "Healthtech",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-12 sm:py-16">
      <div className="container-x">
        <SectionHeading
          eyebrow="In their words"
          title={
            <>
              Teams stop dreading{" "}
              <span className="text-bone-400">the usage dashboard</span>
            </>
          }
        />

        <StaggerGroup
          className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          gap={0.09}
        >
          {QUOTES.map((q) => (
            <motion.figure
              key={q.name + q.org}
              variants={fadeUp}
              className={`glass flex flex-col justify-between rounded-4xl p-7 sm:p-8 ${
                q.featured ? "lg:col-span-1 lg:row-span-1" : ""
              }`}
            >
              <span className="font-display text-5xl leading-none text-lime/50">
                &ldquo;
              </span>
              <blockquote className="mt-2 text-lg leading-relaxed text-bone-100">
                {q.quote}
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-white/8 pt-5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-lime/15 font-display text-sm font-semibold text-lime">
                  {q.name.charAt(0)}
                </span>
                <span>
                  <span className="block text-sm font-medium text-bone-50">
                    {q.name}
                  </span>
                  <span className="block label-mono">{q.org}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
