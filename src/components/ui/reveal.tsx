"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * A short fade-up as content enters the viewport, once.
 * Reduced-motion users get the content immediately (see MotionProvider),
 * and a <noscript> rule in the root layout keeps it visible without JS.
 */
export function Reveal({
  children,
  delay = 0,
  y = 12,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
