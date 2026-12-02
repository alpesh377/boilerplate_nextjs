"use client";

import { useCallback } from "react";
import type { UserRole } from "@/features/auth/config/auth-config";
import { useAuthStore } from "@/features/auth/slices/use-auth-store";

export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const accessToken = useAuthStore((state) => state.accessToken);
  const status = useAuthStore((state) => state.status);

  const hasRole = useCallback(
    (allowedRoles: readonly UserRole[]) => {
      if (!user) {
        return false;
      }
      return allowedRoles.includes(user.role);
    },
    [user],
  );

  return {
    user,
    accessToken,
    status,
    isAuthenticated: status === "authenticated" && user !== null,
    isLoading: status === "idle",
    hasRole,
  };
}
