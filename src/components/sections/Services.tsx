import { motion } from "framer-motion";
import { SectionHeading } from "../primitives/SectionHeading";
import { StaggerGroup } from "../primitives/Reveal";
import { fadeUp } from "../../lib/motion";
import { cx } from "../../lib/cx";
import {
  CacheIcon,
  RagIcon,
  FlowIcon,
  GaugeIcon,
  ArrowUpRight,
} from "../primitives/Icons";

type Service = {
  id: string;
  icon: (p: { className?: string }) => JSX.Element;
  kicker: string;
  title: string;
  body: string;
  points: string[];
  metric: { value: string; label: string };
  span: string;
};

const SERVICES: Service[] = [
  {
    id: "caching",
    icon: CacheIcon,
    kicker: "01 — Semantic caching",
    title: "Stop paying twice for the same answer",
    body: "We put a semantic cache in front of your models. Requests that mean the same thing — not just match character-for-character — resolve from cache in milliseconds, never touching a paid endpoint.",
    points: [
      "Embedding-based similarity, not brittle string matching",
      "Tunable freshness + TTL per route and per tenant",
      "Redis / vector-backed, deployed in your cloud",
    ],
    metric: { value: "71%", label: "typical hit rate" },
    span: "lg:col-span-3 lg:row-span-2",
  },
  {
    id: "rag",
    icon: RagIcon,
    kicker: "02 — RAG context",
    title: "Send the right 200 tokens, not 6,000",
    body: "We design retrieval pipelines that fetch only the context a query actually needs, so prompts stay lean and answers stay grounded.",
    points: [
      "Chunking, reranking & compression tuned to your data",
      "Grounded answers with citations to cut hallucinations",
    ],
    metric: { value: "−83%", label: "prompt size" },
    span: "lg:col-span-3",
  },
  {
    id: "n8n",
    icon: FlowIcon,
    kicker: "03 — Orchestration",
    title: "Route work to the cheapest capable model",
    body: "With n8n we orchestrate multi-step flows: small models handle the easy 90%, frontier models get reserved for what truly needs them — automatically.",
    points: [
      "Model cascades & fallbacks with budget guards",
      "Batching, async queues, and human-in-the-loop steps",
    ],
    metric: { value: "3.2×", label: "throughput / $" },
    span: "lg:col-span-3",
  },
  {
    id: "observability",
    icon: GaugeIcon,
    kicker: "04 — Observability & guardrails",
    title: "Every token, traced. Every regression, caught.",
    body: "You can't optimize what you can't see. We instrument spend per feature, per customer, and per prompt — with eval gates that block quality drops before they reach users.",
    points: [
      "Real-time cost dashboards & per-tenant attribution",
      "Automated eval suites on every prompt change",
      "Budget alerts and rate-limit safety nets",
    ],
    metric: { value: "100%", label: "spend visibility" },
    span: "lg:col-span-6",
  },
];

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-12 sm:py-16">
      <div className="container-x">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Four levers.{" "}
              <span className="text-bone-400">One dramatically smaller bill.</span>
            </>
          }
          description="We don't sell a dashboard you have to operate. We engineer the optimization layer into your product and hand it back faster and cheaper."
        />

        <StaggerGroup
          className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-6"
          gap={0.1}
        >
          {SERVICES.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <motion.article
      variants={fadeUp}
      className={cx(
        "group glass relative flex flex-col justify-between overflow-hidden rounded-4xl p-7 transition-all duration-500 hover:border-white/16 sm:p-8",
        service.span
      )}
    >
      {/* hover wash */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-lime/[0.07] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] text-lime transition-colors duration-300 group-hover:border-lime/30">
            <Icon className="h-6 w-6" />
          </span>
          <span className="label-mono pt-1">{service.kicker}</span>
        </div>

        <h3 className="mt-7 max-w-md text-2xl font-medium leading-tight tracking-tight text-bone-50 sm:text-[1.7rem]">
          {service.title}
        </h3>
        <p className="mt-4 max-w-lg text-[0.98rem] leading-relaxed text-bone-300">
          {service.body}
        </p>

        <ul className="mt-6 flex flex-col gap-2.5">
          {service.points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-sm text-bone-200">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-lime" />
              {p}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-8 flex items-end justify-between border-t border-white/8 pt-5">
        <div>
          <div className="font-display text-3xl font-semibold tracking-tight text-bone-50">
            {service.metric.value}
          </div>
          <div className="mt-0.5 label-mono">{service.metric.label}</div>
        </div>
        <ArrowUpRight className="h-5 w-5 text-bone-400 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-lime" />
      </div>
    </motion.article>
  );
}
