import AuthGuard from "@/components/auth/auth-guard";
import StaffDashboardOverview from "@/components/dashboard/staff/staff-dashboard-overview";

export default function StaffDashboardPage() {
  return (
    <AuthGuard>
      <StaffDashboardOverview />
    </AuthGuard>
  );
}