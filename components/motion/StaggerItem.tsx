"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT_QUINT } from "./easing";

const STAGGER_STEP_SECONDS = 0.07;

interface StaggerItemProps {
  index: number;
  className?: string;
  children: ReactNode;
}

export function StaggerItem({ index, className, children }: StaggerItemProps) {
  return (
    <motion.li
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, delay: index * STAGGER_STEP_SECONDS, ease: EASE_OUT_QUINT }}
    >
      {children}
    </motion.li>
  );
}
