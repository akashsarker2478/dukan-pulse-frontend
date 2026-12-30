
import type { ReactNode } from "react";

import AuthHeader from "@/components/shared/auth-header";
import LanguageProvider from "@/providers/language-provider";

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <LanguageProvider>
      <AuthHeader />

      <main className="min-h-[calc(100vh-76px)] bg-background">
        {children}
      </main>
    </LanguageProvider>
  );
}
