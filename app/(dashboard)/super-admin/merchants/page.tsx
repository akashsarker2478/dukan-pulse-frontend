import AuthGuard from "@/components/auth/auth-guard";
import MerchantManagement from "@/components/dashboard/super-admin/merchant-management";

export default function MerchantManagementPage() {
  return (
    <AuthGuard>
      <MerchantManagement />
    </AuthGuard>
  );
}