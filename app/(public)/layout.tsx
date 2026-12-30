
import type { ReactNode } from "react";

import Navbar from "@/components/shared/navbar";
import BackToTopButton from "@/components/shared/back-to-top-button";

export default function PublicLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />

      <main className="flex-1">{children}</main>

      <BackToTopButton />
    </>
  );
}
