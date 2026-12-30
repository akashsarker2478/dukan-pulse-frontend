
import RegisterForm from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <main className="relative isolate flex min-h-[calc(100vh-64px)] items-center overflow-hidden bg-background px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl">
        <RegisterForm />
      </div>
    </main>
  );
}
