"use client";
import { motion, Variants } from "framer-motion";

const lineVariants: Variants = {
  hidden: { opacity: 0, x: 100 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function AnimatedTitle({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const lines = text.split("\n");

  return (
    <motion.h2
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}>
      {lines.map((line, i) => (
        <motion.span key={i} className="block" variants={lineVariants}>
          {line}
        </motion.span>
      ))}
    </motion.h2>
  );
}
