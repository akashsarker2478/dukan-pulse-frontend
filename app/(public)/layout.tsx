
import type { ReactNode } from "react";

import Navbar from "@/components/shared/navbar";
import BackToTopButton from "@/components/shared/back-to-top-button";
import LanguageProvider from "@/providers/language-provider";

export default function PublicLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <LanguageProvider>
      <Navbar />

      <main className="flex-1">{children}</main>

      <BackToTopButton />
    </LanguageProvider>
  );
}
