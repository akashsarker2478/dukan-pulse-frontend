
import AuthGuard from "@/components/auth/auth-guard";

export default function SuperAdminDashboardPage() {
  return (
    <AuthGuard>
      <main className="min-h-screen bg-background p-6">
        <h1 className="text-2xl font-bold text-foreground">
          Super Admin Dashboard
        </h1>

        <p className="mt-2 text-muted-foreground">
          Welcome to DokanPulse Admin Panel!
        </p>
      </main>
    </AuthGuard>
  );
}
