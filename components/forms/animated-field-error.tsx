"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AlertCircle } from "lucide-react";
import { FieldError } from "@/components/ui/field";

const ERROR_EASE = [0.23, 1, 0.32, 1] as const;

export interface AnimatedFieldErrorProps {
  id: string;
  message?: string;
}

export function AnimatedFieldError({ id, message }: AnimatedFieldErrorProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.div
          key="field-error"
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, height: 0, y: -4 }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : {
                  opacity: 1,
                  height: "auto",
                  y: 0,
                  transition: { duration: 0.18, ease: ERROR_EASE },
                }
          }
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.12, ease: "easeOut" } }
              : {
                  opacity: 0,
                  height: 0,
                  y: -2,
                  transition: { duration: 0.12, ease: ERROR_EASE },
                }
          }
          className="overflow-hidden"
        >
          <FieldError id={id} className="flex items-center gap-1.5 pt-0.5">
            <AlertCircle aria-hidden="true" className="size-3.5 shrink-0" />
            <span>{message}</span>
          </FieldError>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
