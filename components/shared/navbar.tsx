"use client";

import Image from "next/image";
import Link from "next/link";

import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

import LanguageSwitcher from "./language-switcher";
import ThemeSwitcher from "./theme-switcher";

export default function Navbar() {
  const language = useLanguageStore((state) => state.language);
  const t = getTranslation(language);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" aria-label="DokanPulse Home">
          <Image
            src="/logos/DokanPulseLogo.png"
            alt="DokanPulse Logo"
            width={180}
            height={50}
            priority
            className="h-auto w-36 object-contain sm:w-40"
          />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/#features"
            className="text-sm font-medium text-foreground transition hover:text-primary"
          >
            {t.features}
          </Link>

          <Link
            href="/#about"
            className="text-sm font-medium text-foreground transition hover:text-primary"
          >
            {t.about}
          </Link>

          <Link
            href="/#contact"
            className="text-sm font-medium text-foreground transition hover:text-primary"
          >
            {t.contact}
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <ThemeSwitcher />

          <LanguageSwitcher />

          <Link
            href="/login"
            className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-muted sm:inline-flex"
          >
            {t.login}
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            {t.getStarted}
          </Link>
        </div>
      </nav>
    </header>
  );
}