"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { usePathname, useRouter } from "next/navigation";
import {
  AUTH_CONFIG,
  isProtectedRoute,
} from "@/features/auth/config/auth-config";
import { authService } from "@/features/auth/services/auth-service";
import { useAuthStore } from "@/features/auth/slices/use-auth-store";
import {
  configureAuthInterceptor,
  setAccessTokenGetter,
} from "@/services/api-client";
import { QUERY_KEYS } from "@/services/query-keys";

/**
 * Connects Zustand auth state and TanStack Query cache invalidation
 * to the Axios request and single-flight 401 refresh interceptors.
 */
export function AuthSessionBridge() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setAccessTokenGetter(() => useAuthStore.getState().accessToken);

    configureAuthInterceptor({
      onRefreshToken: async () => {
        const response = await authService.refresh();
        const { accessToken, user } = response.data;
        const store = useAuthStore.getState();

        if (user) {
          store.setSession({ user, accessToken });
        } else {
          store.setAccessToken(accessToken);
        }

        return accessToken;
      },
      onAuthFailure: () => {
        useAuthStore.getState().clearSession();
        queryClient.removeQueries({ queryKey: QUERY_KEYS.auth.all });

        if (isProtectedRoute(pathname)) {
          const loginUrl = `${AUTH_CONFIG.loginPath}?callbackUrl=${encodeURIComponent(pathname)}`;
          router.replace(loginUrl);
        }
      },
    });
  }, [pathname, queryClient, router]);

  return null;
}
