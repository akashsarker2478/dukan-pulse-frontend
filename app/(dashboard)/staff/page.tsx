
import AuthGuard from "@/components/auth/auth-guard";

export default function StaffDashboardPage() {
  return (
    <AuthGuard>
      <main className="min-h-screen bg-background p-6">
        <h1 className="text-2xl font-bold text-foreground">
          Staff Dashboard
        </h1>

        <p className="mt-2 text-muted-foreground">
          Welcome to DokanPulse Staff Panel!
        </p>
      </main>
    </AuthGuard>
  );
}
