"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Enter({ children, className, delay = 0, fade = false }: { children: ReactNode; className?: string; delay?: number; fade?: boolean }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: fade ? 0.35 : 1, y: 14 }}
    animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: reduce ? 0 : delay }}>
    {children}
  </motion.div>;
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} data-scroll-reveal
    initial={reduce ? false : { opacity: 0.92, y: 22 }}
    whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </motion.div>;
}
