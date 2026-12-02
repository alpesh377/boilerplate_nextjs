"use client";

import * as React from "react";
import { MotionReveal } from "@/components/common/motion-reveal";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/utils/cn";

export interface AuthCardProps {
  title: string;
  description: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function AuthCard({
  title,
  description,
  children,
  footer,
  className,
}: AuthCardProps) {
  return (
    <MotionReveal
      duration={0.22}
      offsetY={8}
      scaleFrom={0.985}
      className="w-full max-w-md"
    >
      <Card className={cn("w-full shadow-sm", className)}>
        <CardHeader className="space-y-1.5">
          <CardTitle className="text-xl font-semibold tracking-tight">
            {title}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>{children}</CardContent>
        {footer && (
          <CardFooter className="flex flex-col items-center gap-2 border-t border-border pt-4 text-sm text-muted-foreground">
            {footer}
          </CardFooter>
        )}
      </Card>
    </MotionReveal>
  );
}
