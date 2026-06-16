import { Logo } from "../Logo";
import { ArrowUpRight } from "../primitives/Icons";

const COLS = [
  {
    title: "Services",
    links: [
      { label: "Semantic caching", href: "#services" },
      { label: "RAG context", href: "#services" },
      { label: "n8n orchestration", href: "#services" },
      { label: "Observability", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Method", href: "#method" },
      { label: "Results", href: "#results" },
      { label: "FAQ", href: "#faq" },
      { label: "Book an audit", href: "#contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden pt-20">
      <div className="container-x">
        <div className="grid gap-12 border-t border-white/10 py-16 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-bone-300">
              An AI cost-engineering studio. We make your product spend less per
              token and ship more intelligence per dollar.
            </p>
            <a
              href="mailto:hello@tokenwise.ai"
              className="group mt-6 inline-flex items-center gap-2 text-bone-50"
            >
              <span className="border-b border-transparent transition-colors group-hover:border-lime">
                hello@tokenwise.ai
              </span>
              <ArrowUpRight className="h-4 w-4 text-lime transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="label-mono">{col.title}</h4>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-bone-300 transition-colors duration-200 hover:text-bone-50"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 py-8 sm:flex-row sm:items-center">
          <p className="text-sm text-bone-400">
            © {new Date().getFullYear()} Tokenwise. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-bone-400">
            <a href="#" className="transition-colors hover:text-bone-100">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-bone-100">
              Terms
            </a>
            <a href="#contact" className="transition-colors hover:text-bone-100">
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div
        aria-hidden
        className="pointer-events-none select-none overflow-hidden"
      >
        <div className="container-x">
          <div className="text-shimmer -mb-[0.18em] mt-2 text-center font-display text-[26vw] font-semibold leading-none tracking-tightest lg:text-[20vw]">
            tokenwise
          </div>
        </div>
      </div>
    </footer>
  );
}
