import { ErrorBoundary } from "@/components/common/error-boundary";
import { PageHeader } from "@/components/common/page-header";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { UserMenu } from "@/features/auth/components/user-menu";
import { StarterShowcase } from "@/features/starter-demo/components/starter-showcase";

export default function HomePage() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="border-b border-border bg-card/50">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground">
            <span>Next.js Boilerplate</span>
            <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-normal text-muted-foreground">
              App Router
            </span>
          </div>
          <div className="flex items-center gap-2">
            <UserMenu />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6">
        <PageHeader
          title="Production Starter Foundation"
          badgeText="Ready to Clone"
          description="Pre-configured with shadcn/ui CLI primitives, CSS design tokens, Zustand state management, Axios + TanStack Query, React Hook Form + Zod validation, and reusable frontend auth scaffolding."
        />

        <ErrorBoundary title="Starter showcase failed to render">
          <StarterShowcase />
        </ErrorBoundary>
      </main>
    </div>
  );
}
