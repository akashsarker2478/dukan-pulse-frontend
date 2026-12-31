
import AuthGuard from "@/components/auth/auth-guard";
import StaffManagement from "@/components/dashboard/merchant/staff-management";

export default function MerchantStaffPage() {
  return (
    <AuthGuard>
      <main className="p-4 pb-20 sm:p-6">
        <StaffManagement />
      </main>
    </AuthGuard>
  );
}
