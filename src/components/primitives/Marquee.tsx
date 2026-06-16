import type { ReactNode } from "react";
import { cx } from "../../lib/cx";

type MarqueeProps = {
  children: ReactNode;
  className?: string;
  fast?: boolean;
  reverse?: boolean;
};

/** Seamless horizontal marquee. Children are duplicated for an infinite loop. */
export function Marquee({ children, className, fast, reverse }: MarqueeProps) {
  return (
    <div className={cx("mask-fade-x flex overflow-hidden", className)}>
      <div
        className={cx(
          "flex shrink-0 items-center",
          fast ? "animate-marquee-fast" : "animate-marquee",
          reverse && "[animation-direction:reverse]"
        )}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
