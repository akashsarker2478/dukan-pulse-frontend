
import LoginForm from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-background px-4 py-10 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl">
        <LoginForm />
      </div>
    </main>
  );
}
