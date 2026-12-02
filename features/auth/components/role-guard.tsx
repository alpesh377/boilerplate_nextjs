"use client";

import * as React from "react";
import { ShieldAlert } from "lucide-react";
import { StateCrossfade } from "@/components/common/state-crossfade";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import type { UserRole } from "@/features/auth/config/auth-config";
import { useAuth } from "@/features/auth/hooks/use-auth";

export interface RoleGuardProps {
  allowedRoles: readonly UserRole[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function RoleGuard({
  allowedRoles,
  children,
  fallback,
}: RoleGuardProps) {
  const { isLoading, isAuthenticated, hasRole } = useAuth();

  let guardKey = "allowed";
  let content: React.ReactNode = children;

  if (isLoading) {
    guardKey = "loading";
    content = (
      <div className="space-y-2" aria-busy="true">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-16 w-full" />
      </div>
    );
  } else if (!isAuthenticated || !hasRole(allowedRoles)) {
    guardKey = "restricted";
    content = fallback ?? (
      <Alert variant="destructive">
        <ShieldAlert aria-hidden="true" />
        <AlertTitle>Access restricted</AlertTitle>
        <AlertDescription>
          You do not have permission to view this section.
        </AlertDescription>
      </Alert>
    );
  }

  return <StateCrossfade stateKey={guardKey}>{content}</StateCrossfade>;
}
