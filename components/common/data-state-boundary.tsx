"use client";

import * as React from "react";
import { AlertCircle, Inbox, RefreshCw } from "lucide-react";
import { StateCrossfade } from "@/components/common/state-crossfade";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getErrorMessage } from "@/utils/error-handler";

export interface DataStateBoundaryProps {
  isLoading: boolean;
  isError: boolean;
  error?: unknown;
  isEmpty?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: React.ReactNode;
  loadingFallback?: React.ReactNode;
  onRetry?: () => void;
  children: React.ReactNode;
}

export function DataStateBoundary({
  isLoading,
  isError,
  error,
  isEmpty = false,
  emptyTitle = "No items found",
  emptyDescription = "There is no data to display right now.",
  emptyAction,
  loadingFallback,
  onRetry,
  children,
}: DataStateBoundaryProps) {
  let stateKey = "ready";
  let content: React.ReactNode = children;

  if (isLoading) {
    stateKey = "loading";
    content = loadingFallback ?? (
      <div className="space-y-3" aria-busy="true" aria-label="Loading content">
        <Skeleton className="h-5 w-1/3" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
      </div>
    );
  } else if (isError) {
    stateKey = "error";
    content = (
      <Alert variant="destructive">
        <AlertCircle aria-hidden="true" />
        <AlertTitle>Unable to load data</AlertTitle>
        <AlertDescription className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span>{getErrorMessage(error)}</span>
          {onRetry && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onRetry}
              className="w-fit"
            >
              <RefreshCw aria-hidden="true" className="size-3.5" />
              <span>Retry</span>
            </Button>
          )}
        </AlertDescription>
      </Alert>
    );
  } else if (isEmpty) {
    stateKey = "empty";
    content = (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 px-6 py-10 text-center">
        <Inbox
          aria-hidden="true"
          className="mb-3 size-8 text-muted-foreground"
        />
        <p className="text-sm font-medium text-foreground">{emptyTitle}</p>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          {emptyDescription}
        </p>
        {emptyAction && <div className="mt-4">{emptyAction}</div>}
      </div>
    );
  }

  return <StateCrossfade stateKey={stateKey}>{content}</StateCrossfade>;
}
