import type { UserRole } from "@/features/auth/config/auth-config";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface AuthSessionPayload {
  userId: string;
  email: string;
  name: string;
  role: UserRole;
  expiresAt: number;
}

export interface AuthResponse {
  user: AuthUser;
  accessToken: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
  user?: AuthUser;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
}

export type AuthStatus = "idle" | "authenticated" | "unauthenticated";
