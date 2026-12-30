
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Package,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";

import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

export default function HeroSection() {
  const language = useLanguageStore((state) => state.language);
  const t = getTranslation(language);

  const [activeCard, setActiveCard] = useState(0);
  const [visible, setVisible] = useState(true);

  const switchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cards = [
    {
      title: t.hero.sales.title,
      description: t.hero.sales.description,
      value: language === "bn" ? "৳ ২৫,৪৫০" : "৳ 25,450",
      icon: ShoppingBag,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: t.hero.profit.title,
      description: t.hero.profit.description,
      value: language === "bn" ? "৳ ৫,৮০০" : "৳ 5,800",
      icon: TrendingUp,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      title: t.hero.dueCollection.title,
      description: t.hero.dueCollection.description,
      value: language === "bn" ? "৳ ৮,২০০" : "৳ 8,200",
      icon: Wallet,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
    },
    {
      title: t.hero.notification.title,
      description: t.hero.notification.description,
      value: language === "bn" ? "০৩" : "03",
      icon: Bell,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      message: t.hero.notification.message,
      badge: t.hero.notification.badge,
    },
  ];

  // Automatically change dashboard cards
  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);

      switchTimeoutRef.current = setTimeout(() => {
        setActiveCard((previous) => (previous + 1) % cards.length);
        setVisible(true);
      }, 450);
    }, 4000);

    return () => {
      clearInterval(interval);

      if (switchTimeoutRef.current) {
        clearTimeout(switchTimeoutRef.current);
      }
    };
  }, [cards.length]);

  // Manually change dashboard card
  const handleCardChange = (index: number) => {
    if (index === activeCard) return;

    if (switchTimeoutRef.current) {
      clearTimeout(switchTimeoutRef.current);
    }

    setVisible(false);

    switchTimeoutRef.current = setTimeout(() => {
      setActiveCard(index);
      setVisible(true);
    }, 300);
  };

  const currentCard = cards[activeCard];
  const CardIcon = currentCard.icon;

  return (
    <section className="relative isolate overflow-hidden bg-background">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-80 w-80 rounded-full bg-emerald-500/10 blur-[100px]" />

      <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-12 pt-10 sm:gap-14 sm:px-6 sm:pb-14 sm:pt-12 lg:min-h-[calc(100svh-72px)] lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-10">

        {/* Left Side: Hero Content */}
        <div className="relative z-10 flex flex-col items-start">
          {/* Badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-2 text-xs font-medium text-primary sm:mb-6 sm:px-4 sm:text-sm">
            <Sparkles size={15} />
            <span>{t.hero.dashboardTitle}</span>
          </div>

          {/* Main Heading */}
          <h1 className="max-w-2xl text-[2rem] font-bold leading-[1.35] tracking-tight text-foreground sm:text-4xl sm:leading-[1.3] md:text-5xl lg:text-[3.5rem]">
            {t.hero.title}
          </h1>

          {/* Highlight Heading */}
          <h2 className="mt-2.5 max-w-2xl text-2xl font-bold leading-[1.4] tracking-tight text-primary sm:mt-3 sm:text-3xl md:text-4xl lg:text-[2.75rem]">
            {t.hero.subtitle}
          </h2>

          {/* Description */}
          <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
            {t.hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:gap-4">
            <Link
              href="/register"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/15 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/25 sm:px-7 sm:py-4 sm:text-base"
            >
              {t.hero.primaryButton}
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/demo"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-primary/5 sm:px-7 sm:py-4 sm:text-base"
            >
              <ShoppingBag size={18} />
              {t.hero.demoButton}
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Trust Points */}
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted-foreground sm:mt-9 sm:gap-x-6 sm:text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="shrink-0 text-primary" />
              POS Management
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="shrink-0 text-primary" />
              Inventory
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="shrink-0 text-primary" />
              Due Tracking
            </div>
          </div>
        </div>

        {/* Right Side: Animated Dashboard Illustration */}
        <div className="relative mx-auto w-full max-w-xl lg:mt-0">
          {/* Background Decorative Glow */}
          <div className="absolute -inset-3 rounded-[32px] bg-gradient-to-br from-emerald-500/10 via-transparent to-blue-500/10 blur-2xl sm:-inset-5 sm:rounded-[40px]" />

          <div className="relative rounded-2xl border border-border/70 bg-card/80 p-3 shadow-2xl shadow-primary/10 backdrop-blur-xl sm:rounded-[28px] sm:p-5 md:p-7">

            {/* Dashboard Header */}
            <div className="mb-5 flex items-center justify-between sm:mb-7">
              <div>
                <p className="text-sm font-semibold text-foreground sm:text-base">
                  DokanPulse
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  {t.hero.dashboardTitle}
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-full bg-primary/10 px-2.5 py-1.5 text-[10px] font-medium text-primary sm:px-3 sm:py-2 sm:text-xs">
                <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                {t.hero.dashboardLabel}
              </div>
            </div>

            {/* Main Animated Card */}
            <div className="relative flex min-h-[235px] items-center justify-center overflow-hidden rounded-xl bg-muted/60 p-3 sm:min-h-[280px] sm:rounded-2xl sm:p-8">
              {/* Soft Glow */}
              <div className="absolute h-48 w-48 rounded-full bg-primary/10 blur-3xl" />

              <div
                className={`relative w-full max-w-sm rounded-xl border border-border/70 bg-card p-5 shadow-xl transition-all duration-500 ease-in-out sm:rounded-2xl sm:p-6 ${
                  visible
                    ? "translate-y-0 scale-100 opacity-100"
                    : "-translate-y-4 scale-[0.97] opacity-0"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`rounded-xl p-2.5 sm:p-3 ${currentCard.bg}`}>
                    <CardIcon
                      size={24}
                      className={currentCard.color}
                    />
                  </div>

                  {currentCard.badge && (
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-semibold text-primary sm:text-xs">
                      {currentCard.badge}
                    </span>
                  )}
                </div>

                <p className="mt-5 text-xs font-medium text-muted-foreground sm:mt-6 sm:text-sm">
                  {currentCard.title}
                </p>

                <h3 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {currentCard.value}
                </h3>

                {currentCard.message && (
                  <p className="mt-3 text-xs font-semibold text-primary sm:text-sm">
                    {currentCard.message}
                  </p>
                )}

                <p className="mt-3 text-xs leading-6 text-muted-foreground sm:text-sm">
                  {currentCard.description}
                </p>

                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-muted sm:mt-6">
                  <div className="h-full w-2/3 rounded-full bg-primary transition-all duration-700" />
                </div>
              </div>
            </div>

            {/* Card Indicators */}
            <div className="mt-4 flex items-center justify-center gap-2 sm:mt-5">
              {cards.map((card, index) => (
                <button
                  key={card.title}
                  type="button"
                  aria-label={`Show ${card.title}`}
                  aria-pressed={activeCard === index}
                  onClick={() => handleCardChange(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeCard === index
                      ? "w-8 bg-primary"
                      : "w-2 bg-muted-foreground/30 hover:bg-primary/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Floating Inventory Card */}
          <div className="absolute -left-5 top-16 hidden animate-bounce items-center gap-3 rounded-xl border border-border bg-card p-3 shadow-xl [animation-duration:5s] sm:flex md:-left-12">
            <div className="rounded-lg bg-emerald-500/10 p-2">
              <Package size={21} className="text-emerald-500" />
            </div>

            <div>
              <p className="text-xs font-semibold text-foreground">
                Inventory
              </p>
              <p className="text-[11px] text-muted-foreground">
                Stock Management
              </p>
            </div>
          </div>

          {/* Floating Notification Card */}
          <div className="absolute -right-3 bottom-20 hidden animate-bounce items-center gap-3 rounded-xl border border-border bg-card p-3 shadow-xl [animation-duration:6s] sm:flex md:-right-10">
            <div className="rounded-lg bg-orange-500/10 p-2">
              <Bell size={21} className="text-orange-500" />
            </div>

            <div>
              <p className="text-xs font-semibold text-foreground">
                {t.hero.notification.message}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {t.hero.notification.badge}
              </p>
            </div>

            <span className="h-2 w-2 rounded-full bg-orange-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
