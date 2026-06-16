import { motion } from "framer-motion";
import { fadeUp, stagger } from "../../lib/motion";
import { cx } from "../../lib/cx";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: Props) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      variants={stagger(0.12)}
      className={cx(
        "flex max-w-3xl flex-col gap-5",
        align === "center" && "mx-auto items-center text-center",
        className
      )}
    >
      <motion.span variants={fadeUp} className="eyebrow">
        <span className="h-1.5 w-1.5 rounded-full bg-lime" />
        {eyebrow}
      </motion.span>
      <motion.h2
        variants={fadeUp}
        className="text-balance text-4xl font-medium leading-[1.02] tracking-tight text-bone-50 sm:text-5xl lg:text-6xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUp}
          className={cx(
            "text-lg leading-relaxed text-bone-300",
            align === "center" && "max-w-2xl"
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
