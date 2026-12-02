export const USER_ROLES = {
  ADMIN: "admin",
  MEMBER: "member",
  VIEWER: "viewer",
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

export type AuthStrategy = "bff-cookie" | "bearer-token";

export const AUTH_CONFIG = {
  strategy: "bff-cookie" as AuthStrategy,
  sessionCookieName: "app_session",
  refreshCookieName: "app_refresh_token",
  sessionTtlSeconds: 60 * 60 * 24 * 7, // 7 days
  accessTokenTtlSeconds: 60 * 15, // 15 minutes
  loginPath: "/login",
  registerPath: "/register",
  forgotPasswordPath: "/forgot-password",
  defaultLoginRedirect: "/dashboard",
  defaultLogoutRedirect: "/login",
  publicRoutes: ["/"] as readonly string[],
  authRoutes: ["/login", "/register", "/forgot-password"] as readonly string[],
  protectedPrefixes: ["/dashboard", "/settings", "/profile"] as readonly string[],
  endpoints: {
    login: "/auth/login",
    register: "/auth/register",
    logout: "/auth/logout",
    refresh: "/auth/refresh",
    me: "/auth/me",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
  },
} as const;

export function isAuthRoute(pathname: string): boolean {
  return AUTH_CONFIG.authRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

export function isProtectedRoute(pathname: string): boolean {
  return AUTH_CONFIG.protectedPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}
