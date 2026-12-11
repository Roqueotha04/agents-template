"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT_QUINT } from "./easing";

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
    >
      {children}
    </motion.div>
  );
}
