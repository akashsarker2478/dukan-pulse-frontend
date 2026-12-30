
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
  Mail,
} from "lucide-react";

import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

export default function FooterSection() {
  const { language } = useLanguageStore();
  const t = getTranslation(language).footerSection;

  const exploreLinks = [
    { label: t.links.features, href: "/#features" },
    { label: t.links.about, href: "/#about" },
    { label: t.links.dueBook, href: "/#dueBook" },
    { label: t.links.roles, href: "/#roles" },
    { label: t.links.faq, href: "/#faq" },
  ];

  const accountLinks = [
    { label: t.links.demo, href: "/demo" },
    { label: t.links.login, href: "/login" },
    { label: t.links.register, href: "/register" },
  ];

  const socialLinks = [
    {
      label: "GitHub",
      href: "https://github.com/akashsarker2478",
      icon: Code2,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/akashsarker/",
      icon: BriefcaseBusiness,
    },
    {
      label: "Email",
      href: "mailto:akashsarker2478@gmail.com",
      icon: Mail,
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-primary/15 bg-primary/[0.07]">
      {/* Subtle background decoration */}
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-primary/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-72 w-72 rounded-full bg-blue-500/[0.06] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pb-6 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-2">
            <Link
              href="/"
              aria-label="DokanPulse Home"
              className="inline-flex"
            >
              <Image
                src="/logos/DokanPulseLogo.png"
                alt="DokanPulse"
                width={180}
                height={54}
                className="h-11 w-auto object-contain"
              />
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
              {t.description}
            </p>

            {/* Social links */}
            <div className="mt-6">
              <p className="mb-3 text-sm font-semibold text-foreground">
                {language === "bn"
                  ? "আমার সঙ্গে যুক্ত থাকুন"
                  : "Connect with me"}
              </p>

              <div className="flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.label === "Email" ? undefined : "_blank"}
                      rel={
                        social.label === "Email"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      aria-label={social.label}
                      title={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/15 bg-background/70 text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>

              <a
                href="mailto:akashsarker2478@gmail.com"
                className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Mail size={16} />
                akashsarker2478@gmail.com
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-5 text-base font-semibold text-foreground">
              {t.exploreTitle}
            </h3>

            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="mb-5 text-base font-semibold text-foreground">
              {t.accountTitle}
            </h3>

            <ul className="space-y-3">
              {accountLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="mt-12 border-t border-primary/15 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-muted-foreground sm:text-sm">
              © 2026 DokanPulse. {t.copyright}
            </p>

            <p className="text-xs text-muted-foreground sm:text-sm">
              {t.bottomNote}
            </p>
          </div>

          {/* Developer credit */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-1 border-t border-primary/10 pt-5 text-xs text-muted-foreground">
            <span>
              {language === "bn"
                ? "তৈরি করেছেন"
                : "Designed & Developed by"}
            </span>

            <span className="font-semibold text-foreground">
              Akash Sarkar
            </span>

            <span aria-label="with love" className="text-red-500">
              ♥
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
