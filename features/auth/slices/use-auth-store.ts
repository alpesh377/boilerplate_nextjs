"use client";

import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { AUTH_CONFIG } from "@/features/auth/config/auth-config";
import type { AuthStatus, AuthUser } from "@/features/auth/types/auth.types";

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  status: AuthStatus;
}

interface AuthActions {
  setSession: (payload: { user: AuthUser; accessToken: string | null }) => void;
  setAccessToken: (accessToken: string | null) => void;
  updateUser: (user: AuthUser) => void;
  clearSession: () => void;
}

export type AuthStore = AuthState & AuthActions;

const INITIAL_AUTH_STATE: AuthState = {
  user: null,
  accessToken: null,
  status: "idle",
};

function syncPresenceCookie(isActive: boolean): void {
  if (typeof document === "undefined") {
    return;
  }

  if (isActive) {
    document.cookie = `${AUTH_CONFIG.sessionCookieName}=1; path=/; max-age=${AUTH_CONFIG.sessionTtlSeconds}; SameSite=Lax`;
  } else {
    document.cookie = `${AUTH_CONFIG.sessionCookieName}=; path=/; max-age=0; SameSite=Lax`;
  }
}

export const useAuthStore = create<AuthStore>()(
  devtools(
    (set) => ({
      ...INITIAL_AUTH_STATE,
      setSession: ({ user, accessToken }) => {
        syncPresenceCookie(true);
        set(
          {
            user,
            accessToken,
            status: "authenticated",
          },
          false,
          "auth/setSession",
        );
      },
      setAccessToken: (accessToken) =>
        set({ accessToken }, false, "auth/setAccessToken"),
      updateUser: (user) =>
        set(
          { user, status: "authenticated" },
          false,
          "auth/updateUser",
        ),
      clearSession: () => {
        syncPresenceCookie(false);
        set(
          {
            user: null,
            accessToken: null,
            status: "unauthenticated",
          },
          false,
          "auth/clearSession",
        );
      },
    }),
    { name: "AuthStore" },
  ),
);
