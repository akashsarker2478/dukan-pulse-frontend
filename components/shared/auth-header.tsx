
"use client";

import Image from "next/image";
import Link from "next/link";

import LanguageSwitcher from "./language-switcher";
import ThemeSwitcher from "./theme-switcher";

export default function AuthHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/90 shadow-sm shadow-black/[0.02] backdrop-blur-xl">
      <nav className="mx-auto flex h-[64px] w-full max-w-7xl items-center justify-between gap-3 px-4 sm:h-[76px] sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          aria-label="DokanPulse Home"
          className="shrink-0 transition-opacity hover:opacity-80"
        >
          <Image
            src="/logos/DokanPulseLogo.png"
            alt="DokanPulse Logo"
            width={180}
            height={50}
            priority
            className="h-auto w-[88px] object-contain sm:w-40 lg:w-44"
          />
        </Link>

        {/* Theme and Language Switchers */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeSwitcher />
          <LanguageSwitcher />
        </div>
      </nav>
    </header>
  );
}
