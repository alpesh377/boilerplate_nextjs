import { AUTH_CONFIG } from "@/features/auth/config/auth-config";
import type {
  AuthResponse,
  AuthUser,
  ForgotPasswordPayload,
  LoginCredentials,
  RefreshTokenResponse,
  RegisterPayload,
  ResetPasswordPayload,
} from "@/features/auth/types/auth.types";
import { apiGet, apiPost } from "@/services/api-client";
import type { ApiResponse } from "@/types/api.types";

/**
 * Frontend HTTP service for authentication endpoints.
 * Adapt response unwrapping here if your backend does not wrap payloads in `ApiResponse<T>`.
 */
export const authService = {
  async login(payload: LoginCredentials): Promise<ApiResponse<AuthResponse>> {
    return apiPost<ApiResponse<AuthResponse>, LoginCredentials>(
      AUTH_CONFIG.endpoints.login,
      payload,
    );
  },

  async register(payload: RegisterPayload): Promise<ApiResponse<AuthResponse>> {
    return apiPost<ApiResponse<AuthResponse>, RegisterPayload>(
      AUTH_CONFIG.endpoints.register,
      payload,
    );
  },

  async logout(): Promise<ApiResponse<null>> {
    return apiPost<ApiResponse<null>>(AUTH_CONFIG.endpoints.logout);
  },

  async refresh(): Promise<ApiResponse<RefreshTokenResponse>> {
    return apiPost<ApiResponse<RefreshTokenResponse>>(
      AUTH_CONFIG.endpoints.refresh,
    );
  },

  async getMe(): Promise<ApiResponse<AuthUser>> {
    return apiGet<ApiResponse<AuthUser>>(AUTH_CONFIG.endpoints.me);
  },

  async forgotPassword(
    payload: ForgotPasswordPayload,
  ): Promise<ApiResponse<null>> {
    return apiPost<ApiResponse<null>, ForgotPasswordPayload>(
      AUTH_CONFIG.endpoints.forgotPassword,
      payload,
    );
  },

  async resetPassword(
    payload: ResetPasswordPayload,
  ): Promise<ApiResponse<null>> {
    return apiPost<ApiResponse<null>, ResetPasswordPayload>(
      AUTH_CONFIG.endpoints.resetPassword,
      payload,
    );
  },
};
