import type { Metadata } from "next";
import { MotionReveal } from "@/components/common/motion-reveal";
import { PageHeader } from "@/components/common/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RoleGuard } from "@/features/auth/components/role-guard";
import { USER_ROLES } from "@/features/auth/config/auth-config";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Protected workspace dashboard.",
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        badgeText="Protected Route"
        description="Guarded by proxy.ts + ProtectedShell with Axios single-flight refresh and role-based access control."
      />

      <div className="grid gap-6 md:grid-cols-2">
        <MotionReveal delay={0}>
          <Card>
            <CardHeader>
              <CardTitle>Authenticated Content</CardTitle>
              <CardDescription>
                Visible to any authenticated user with a valid session.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Replace this card with your application metrics, recent activity,
              or feature modules.
            </CardContent>
          </Card>
        </MotionReveal>

        <MotionReveal delay={0.055}>
          <RoleGuard allowedRoles={[USER_ROLES.ADMIN]}>
            <Card>
              <CardHeader>
                <CardTitle>Admin-Only Controls</CardTitle>
                <CardDescription>
                  Wrapped in RoleGuard for client-side role visibility.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Only users with the{" "}
                <code className="rounded bg-muted px-1">admin</code> role see
                this section.
              </CardContent>
            </Card>
          </RoleGuard>
        </MotionReveal>
      </div>
    </div>
  );
}
