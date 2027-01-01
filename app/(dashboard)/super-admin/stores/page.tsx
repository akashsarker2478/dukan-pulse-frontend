
import AuthGuard from "@/components/auth/auth-guard";
import StoreManagement from "@/components/dashboard/super-admin/store-management";

export default function StoreManagementPage() {
  return (
    <AuthGuard>
      <StoreManagement />
    </AuthGuard>
  );
}
