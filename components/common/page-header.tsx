import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/utils/cn";

export interface PageHeaderProps {
  title: string;
  description?: string;
  badgeText?: string;
  headingLevel?: "h1" | "h2";
  actions?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  description,
  badgeText,
  headingLevel = "h1",
  actions,
  className,
}: PageHeaderProps) {
  const HeadingTag = headingLevel;

  return (
    <div
      className={cn(
        "flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <HeadingTag className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {title}
          </HeadingTag>
          {badgeText && <Badge variant="secondary">{badgeText}</Badge>}
        </div>
        {description && (
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 items-center gap-2">{actions}</div>
      )}
    </div>
  );
}
