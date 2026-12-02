"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

const REVEAL_EASE = [0.23, 1, 0.32, 1] as const;

export interface MotionRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  offsetY?: number;
  scaleFrom?: number;
  className?: string;
}

/**
 * Reusable container entrance respecting prefers-reduced-motion.
 */
export function MotionReveal({
  children,
  delay = 0,
  duration = 0.2,
  offsetY = 6,
  scaleFrom = 1,
  className,
}: MotionRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: offsetY, scale: scaleFrom }
      }
      animate={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 1, y: 0, scale: 1 }
      }
      transition={{
        duration: prefersReducedMotion ? 0.15 : duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: REVEAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
