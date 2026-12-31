
import type { Metadata } from "next";
import type { ReactNode } from "react";

import {
  Inter,
  Hind_Siliguri,
  Geist_Mono,
} from "next/font/google";

import { Toaster } from "sonner";

import "./globals.css";

import ThemeProvider from "@/providers/theme-provider";
import AuthProvider from "@/providers/auth-provider";

// English Font
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Bengali Font
const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Code Font
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "DokanPulse | Smart Retail Management",
    template: "%s | DokanPulse",
  },
  description:
    "Manage your shop smarter with DokanPulse. Simplify sales, inventory, and due management in one platform.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${hindSiliguri.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen flex flex-col font-sans">
        <ThemeProvider>
          <AuthProvider>
            {children}
          </AuthProvider>

          <Toaster
            position="top-right"
            richColors
            closeButton
            duration={3000}
            theme="system"
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
