"use client";

import * as React from "react";
import { MotionConfig } from "motion/react";
import { QueryProvider } from "@/components/providers/query-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthSessionBridge } from "@/features/auth/components/auth-session-bridge";

const APP_MOTION_TRANSITION = {
  duration: 0.2,
  ease: [0.23, 1, 0.32, 1] as const,
};

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <QueryProvider>
        <AuthSessionBridge />
        <MotionConfig reducedMotion="user" transition={APP_MOTION_TRANSITION}>
          <TooltipProvider delayDuration={200}>
            {children}
            <Toaster richColors position="bottom-right" />
          </TooltipProvider>
        </MotionConfig>
      </QueryProvider>
    </ThemeProvider>
  );
}
