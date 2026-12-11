"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT_QUINT } from "./easing";

interface MotionListItemProps {
  className?: string;
  role?: string;
  children: ReactNode;
}

export function MotionListItem({ className, role, children }: MotionListItemProps) {
  return (
    <motion.li
      role={role}
      className={className}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: EASE_OUT_QUINT }}
    >
      {children}
    </motion.li>
  );
}
