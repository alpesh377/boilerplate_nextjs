"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const CROSSFADE_EASE = [0.23, 1, 0.32, 1] as const;

export interface StateCrossfadeProps {
  stateKey: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Crossfades between async UI states (loading, error, empty, ready) without layout jumps.
 */
export function StateCrossfade({
  stateKey,
  children,
  className,
}: StateCrossfadeProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.div
        key={stateKey}
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, filter: "blur(2px)" }
        }
        animate={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 1, filter: "blur(0px)" }
        }
        exit={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, filter: "blur(2px)" }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.15, ease: "easeOut" }
            : { duration: 0.18, ease: CROSSFADE_EASE }
        }
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
