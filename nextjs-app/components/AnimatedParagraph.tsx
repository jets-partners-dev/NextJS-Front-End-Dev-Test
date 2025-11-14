"use client";
import { motion } from "framer-motion";

export default function AnimatedParagraph({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.p
      initial={{
        opacity: 0,
        y: 50,
        rotateX: 70,
        transformPerspective: 800,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotateX: 0,
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.9,
        ease: "easeOut",
      }}
      className={className}>
      {children}
    </motion.p>
  );
}
