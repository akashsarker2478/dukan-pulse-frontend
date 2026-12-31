
import AuthGuard from "@/components/auth/auth-guard";
import MerchantDashboardOverview from "@/components/dashboard/merchant/merchant-dashboard-overview";

export default function MerchantDashboardPage() {
  return (
    <AuthGuard>
      <MerchantDashboardOverview />
    </AuthGuard>
  );
}
