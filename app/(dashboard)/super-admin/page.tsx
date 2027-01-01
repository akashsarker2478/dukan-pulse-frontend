import AuthGuard from "@/components/auth/auth-guard";
import SuperAdminDashboardOverview from "@/components/dashboard/super-admin/super-admin-dashboard-overview";

export default function SuperAdminDashboardPage() {
  return (
    <AuthGuard>
      <SuperAdminDashboardOverview />
    </AuthGuard>
  );
}
