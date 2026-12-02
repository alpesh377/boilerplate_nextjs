"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AUTH_CONFIG } from "@/features/auth/config/auth-config";
import { authService } from "@/features/auth/services/auth-service";
import { useAuthStore } from "@/features/auth/slices/use-auth-store";
import type {
  AuthResponse,
  AuthUser,
  ForgotPasswordPayload,
  LoginCredentials,
  RegisterPayload,
  ResetPasswordPayload,
} from "@/features/auth/types/auth.types";
import { useApiMutation, useApiQuery } from "@/hooks/use-api";
import { QUERY_KEYS } from "@/services/query-keys";
import type { ApiResponse } from "@/types/api.types";

export function useCurrentUserQuery(enabled = true) {
  return useApiQuery({
    queryKey: QUERY_KEYS.auth.me(),
    enabled,
    retry: false,
    queryFn: async () => {
      const response = await authService.getMe();
      useAuthStore.getState().updateUser(response.data);
      return response.data;
    },
  });
}

export function useLoginMutation(callbackUrl?: string) {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useApiMutation<ApiResponse<AuthResponse>, LoginCredentials>({
    mutationFn: (credentials) => authService.login(credentials),
    onSuccess: (response) => {
      const { user, accessToken } = response.data;
      useAuthStore.getState().setSession({ user, accessToken });
      queryClient.setQueryData<AuthUser>(QUERY_KEYS.auth.me(), user);
      toast.success(response.message ?? "Signed in successfully.");

      const destination =
        callbackUrl && callbackUrl.startsWith("/")
          ? callbackUrl
          : AUTH_CONFIG.defaultLoginRedirect;
      router.push(destination);
      router.refresh();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
}

export function useRegisterMutation() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useApiMutation<ApiResponse<AuthResponse>, RegisterPayload>({
    mutationFn: (payload) => authService.register(payload),
    onSuccess: (response) => {
      const { user, accessToken } = response.data;
      useAuthStore.getState().setSession({ user, accessToken });
      queryClient.setQueryData<AuthUser>(QUERY_KEYS.auth.me(), user);
      toast.success(response.message ?? "Account created successfully.");
      router.push(AUTH_CONFIG.defaultLoginRedirect);
      router.refresh();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
}

export function useLogoutMutation() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useApiMutation<ApiResponse<null>, void>({
    mutationFn: () => authService.logout(),
    onSettled: () => {
      useAuthStore.getState().clearSession();
      queryClient.removeQueries({ queryKey: QUERY_KEYS.auth.all });
      toast.info("You have been signed out.");
      router.push(AUTH_CONFIG.defaultLogoutRedirect);
      router.refresh();
    },
  });
}

export function useForgotPasswordMutation() {
  return useApiMutation<ApiResponse<null>, ForgotPasswordPayload>({
    mutationFn: (payload) => authService.forgotPassword(payload),
    onSuccess: (response) => {
      toast.success(
        response.message ?? "Reset instructions sent if the account exists.",
      );
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
}

export function useResetPasswordMutation() {
  const router = useRouter();

  return useApiMutation<ApiResponse<null>, ResetPasswordPayload>({
    mutationFn: (payload) => authService.resetPassword(payload),
    onSuccess: (response) => {
      toast.success(response.message ?? "Password updated successfully.");
      router.push(AUTH_CONFIG.loginPath);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
}
