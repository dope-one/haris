import { motion } from "framer-motion";
import { EASE } from "../../lib/motion";

const LINES = [
  ["Most teams", "optimize the", "model."],
  ["We optimize", "the", "economics."],
];

export function Statement() {
  return (
    <section className="relative py-28 sm:py-40">
      <div className="container-x">
        <div className="mx-auto max-w-5xl">
          <p className="mb-8 label-mono">Our whole philosophy, in two lines</p>
          <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-bone-50 sm:text-6xl lg:text-7xl">
            {LINES.map((line, li) => (
              <span key={li} className="block">
                {line.map((w, wi) => {
                  const accent = li === 1 && wi === 0;
                  return (
                    <span key={wi} className="inline-flex overflow-hidden pb-[0.08em]">
                      <motion.span
                        initial={{ y: "110%" }}
                        whileInView={{ y: "0%" }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{
                          duration: 0.85,
                          ease: EASE,
                          delay: (li * 3 + wi) * 0.06,
                        }}
                        className={accent ? "font-serif italic text-lime" : "text-bone-50"}
                      >
                        {w}
                      </motion.span>
                      {wi < line.length - 1 && <span>&nbsp;</span>}
                    </span>
                  );
                })}
              </span>
            ))}
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
            className="mt-10 max-w-xl text-lg leading-relaxed text-bone-300"
          >
            A faster, cheaper AI stack isn&apos;t a trade-off you make against
            quality. It&apos;s an engineering discipline — caching, retrieval, and
            routing applied with intent. That discipline is all we do.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
