
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowUpRight, Languages } from "lucide-react";

import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

import LanguageSwitcher from "./language-switcher";
import ThemeSwitcher from "./theme-switcher";

export default function Navbar() {
  const language = useLanguageStore((state) => state.language);
  const t = getTranslation(language);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isBangla = language === "bn";

  const navLinks = [
    { label: t.features, href: "/#features" },
    { label: t.about, href: "/#about" },
    { label: t.dueBook, href: "/#dueBook" },
    { label: t.roles, href: "/#roles" },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/90 shadow-sm shadow-black/[0.02] backdrop-blur-xl">
      <nav className="relative mx-auto flex h-[64px] w-full max-w-7xl items-center justify-between gap-2 px-3 sm:h-[76px] sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          aria-label="DokanPulse Home"
          onClick={closeMenu}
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

        {/* Desktop Navigation */}
        <div className="hidden items-center rounded-full border border-border/70 bg-muted/40 p-1.5 shadow-inner md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold text-muted-foreground transition-all duration-300 hover:bg-background hover:text-primary hover:shadow-sm"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-2 sm:gap-3 md:flex">
          <ThemeSwitcher />
          <LanguageSwitcher />

          <Link
            href="/login"
            className="whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold text-foreground transition-all duration-300 hover:bg-muted"
          >
            {t.login}
          </Link>

          <Link
            href="/register"
            className="group inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-primary to-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 sm:px-5"
          >
            {t.getStarted}
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

       
{/* Mobile Actions */}
<div className="flex shrink-0 items-center gap-1.5 md:hidden">

  {/* Compact Theme Switcher */}
  <div className="flex h-8 w-8 shrink-0 items-center justify-center [&_button]:!h-8 [&_button]:!w-8 [&_button]:!min-w-8 [&_button]:!px-0 [&_button]:!rounded-lg [&_button_svg]:!h-4 [&_button_svg]:!w-4">
    <ThemeSwitcher />
  </div>

  {/* Mobile Language Switcher - Icon Only */}
  <div className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg">

    {/* Actual Language Switcher */}
    <div className="absolute inset-0 overflow-hidden [&_button]:!flex [&_button]:!h-8 [&_button]:!w-8 [&_button]:!min-w-8 [&_button]:!max-w-8 [&_button]:!items-center [&_button]:!justify-center [&_button]:!overflow-hidden [&_button]:!rounded-lg [&_button]:!border [&_button]:!border-border [&_button]:!bg-background [&_button]:!p-0 [&_button]:!text-transparent [&_button]:!shadow-none [&_button_svg]:!hidden">
      <LanguageSwitcher />
    </div>

    {/* Visible Language Icon */}
    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center rounded-lg border border-border bg-background">
      <Languages className="h-4 w-4 text-foreground" />
    </div>
  </div>

  {/* Hamburger */}
  <button
    type="button"
    onClick={() => setIsMenuOpen((prev) => !prev)}
    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
    aria-expanded={isMenuOpen}
    aria-controls="mobile-navigation"
    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/40 text-foreground transition-colors hover:bg-muted"
  >
    {isMenuOpen ? (
      <X className="h-4 w-4" />
    ) : (
      <Menu className="h-4 w-4" />
    )}
  </button>
</div>

      </nav>

      {/* Mobile Dropdown Menu */}
      <div
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        className={`absolute left-0 right-0 top-full border-b border-border/70 bg-background/95 shadow-lg backdrop-blur-xl transition-all duration-200 md:hidden ${
          isMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0 pointer-events-none"
        }`}
      >
        <div className="mx-auto max-w-7xl px-3 pb-4 pt-2 sm:px-6">

          {/* Anchor Links */}
          <div className="space-y-0.5">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-primary"
              >
                {item.label}
                <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            ))}
          </div>

          <div className="my-2 border-t border-border/70" />

          {/* Demo Button */}
          <Link
            href="/demo"
            onClick={closeMenu}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-primary to-blue-700 px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
          >
            {isBangla
              ? "ডেমো অ্যাকাউন্টে প্রবেশ করুন"
              : "Explore Demo Accounts"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          {/* Login and Register */}
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Link
              href="/login"
              onClick={closeMenu}
              className="flex items-center justify-center rounded-lg border border-border px-3 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
            >
              {t.login}
            </Link>

            <Link
              href="/register"
              onClick={closeMenu}
              className="flex items-center justify-center rounded-lg bg-muted px-3 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted/70"
            >
              {t.getStarted}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
