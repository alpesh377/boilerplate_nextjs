import { NextResponse, type NextRequest } from "next/server";
import {
  AUTH_CONFIG,
  isAuthRoute,
  isProtectedRoute,
} from "@/features/auth/config/auth-config";

/**
 * Optimistic frontend route guard for Next.js 16.
 * Checks for the presence of the configured auth cookie set by your backend
 * (or synced on login) before rendering protected/auth routes.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const hasSessionCookie = Boolean(
    request.cookies.get(AUTH_CONFIG.sessionCookieName)?.value,
  );

  if (isProtectedRoute(pathname) && !hasSessionCookie) {
    const loginUrl = new URL(AUTH_CONFIG.loginPath, request.url);
    loginUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthRoute(pathname) && hasSessionCookie) {
    return NextResponse.redirect(
      new URL(AUTH_CONFIG.defaultLoginRedirect, request.url),
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
