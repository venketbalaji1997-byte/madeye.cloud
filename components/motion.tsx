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

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { y: 18 }}
    whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.42 }}>{children}</motion.div>;
}
