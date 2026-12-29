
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

  const navLinks = [
    { label: t.features, href: "/#features" },
    { label: t.about, href: "/#about" },
    { label: t.contact, href: "/#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/75 shadow-sm shadow-black/[0.02] backdrop-blur-xl">
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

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
            className="h-auto w-36 object-contain sm:w-40"
          />
        </Link>

        {/* Premium Navigation */}
        <div className="hidden items-center rounded-full border border-border/70 bg-muted/40 p-1.5 shadow-inner md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-5 py-2.5 text-sm font-semibold text-muted-foreground transition-all duration-300 hover:bg-background hover:text-primary hover:shadow-sm"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeSwitcher />

          <LanguageSwitcher />

          <Link
            href="/login"
            className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-foreground transition-all duration-300 hover:bg-muted sm:inline-flex"
          >
            {t.login}
          </Link>

          <Link
            href="/register"
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 sm:px-5"
          >
            {t.getStarted}
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
