import { motion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Fixed atmospheric backdrop: a soft lime aurora that drifts on scroll,
 * a faint grid, and a vignette. Sits behind all content.
 */
export function Ambient() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], ["-8%", "26%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["10%", "-22%"]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-[0.5] mask-fade-b" />

      <motion.div
        style={{ y: y1 }}
        className="absolute -left-[12%] top-[-6%] h-[42rem] w-[42rem] rounded-full bg-lime/12 blur-[140px] animate-pulse-glow"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute right-[-14%] top-[34%] h-[38rem] w-[38rem] rounded-full bg-[#3a7bff]/10 blur-[150px]"
      />
      <div className="absolute left-1/2 bottom-[-18%] h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-lime/[0.06] blur-[160px]" />

      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,transparent_55%,rgba(6,7,10,0.85)_100%)]" />
    </div>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.3,
  });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[90] h-[2px] w-full origin-left bg-gradient-to-r from-lime via-lime-soft to-transparent"
    />
  );
}
