import { cx } from "../lib/cx";

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#top"
      className={cx(
        "group inline-flex items-center gap-2.5 text-bone-50",
        className
      )}
      aria-label="Tokenwise — home"
    >
      <span className="relative grid h-8 w-8 place-items-center rounded-lg bg-lime text-ink-950 transition-transform duration-300 ease-spring group-hover:rotate-[10deg]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M5 8h14M12 8v11"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="12" cy="5" r="1.6" fill="currentColor" />
        </svg>
      </span>
      <span className="font-display text-[1.35rem] font-semibold tracking-tight">
        token<span className="text-lime">wise</span>
      </span>
    </a>
  );
}
