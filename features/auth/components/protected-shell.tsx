"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { StateCrossfade } from "@/components/common/state-crossfade";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { Skeleton } from "@/components/ui/skeleton";
import { UserMenu } from "@/features/auth/components/user-menu";
import { AUTH_CONFIG } from "@/features/auth/config/auth-config";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useCurrentUserQuery } from "@/features/auth/hooks/use-auth-queries";
import { useAuthStore } from "@/features/auth/slices/use-auth-store";

export function ProtectedShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated } = useAuth();
  const meQuery = useCurrentUserQuery(!isAuthenticated);

  React.useEffect(() => {
    if (meQuery.isError) {
      useAuthStore.getState().clearSession();
      const loginUrl = `${AUTH_CONFIG.loginPath}?callbackUrl=${encodeURIComponent(pathname)}`;
      router.replace(loginUrl);
    }
  }, [meQuery.isError, pathname, router]);

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="border-b border-border bg-card/50">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <nav
            aria-label="Protected navigation"
            className="flex items-center gap-6 text-sm"
          >
            <Link
              href={AUTH_CONFIG.defaultLoginRedirect}
              className="font-semibold tracking-tight text-foreground"
            >
              Workspace
            </Link>
            <Link
              href="/"
              className="text-muted-foreground transition-colors duration-150 ease hover:text-foreground"
            >
              Starter Home
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <UserMenu />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6">
        <StateCrossfade
          stateKey={!isAuthenticated && meQuery.isLoading ? "loading" : "ready"}
        >
          {!isAuthenticated && meQuery.isLoading ? (
            <div className="space-y-4" aria-busy="true">
              <Skeleton className="h-8 w-56" />
              <Skeleton className="h-40 w-full rounded-xl" />
            </div>
          ) : (
            children
          )}
        </StateCrossfade>
      </main>
    </div>
  );
}
