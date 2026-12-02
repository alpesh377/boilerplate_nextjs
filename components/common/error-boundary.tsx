"use client";

import { catchError, type ErrorInfo } from "next/error";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export interface ErrorBoundaryProps {
  title?: string;
  children: React.ReactNode;
}

function ErrorFallback(
  props: ErrorBoundaryProps,
  { error, retry }: ErrorInfo,
) {
  const message =
    error instanceof Error ? error.message : "An unexpected error occurred.";

  return (
    <Alert variant="destructive" className="my-4">
      <AlertTriangle aria-hidden="true" />
      <AlertTitle>{props.title ?? "Something went wrong"}</AlertTitle>
      <AlertDescription className="mt-2 flex flex-col gap-3">
        <p>{message}</p>
        <div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => retry()}
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            <span>Try again</span>
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  );
}

export const ErrorBoundary = catchError(ErrorFallback);
