
"use client";

import { useEffect, useState } from "react";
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

  useEffect(() => {
    let switchTimeout: ReturnType<typeof setTimeout>;

    const interval = setInterval(() => {
      setVisible(false);

      switchTimeout = setTimeout(() => {
        setActiveCard((previous) => (previous + 1) % cards.length);
        setVisible(true);
      }, 650);
    }, 4000);

    return () => {
      clearInterval(interval);
      clearTimeout(switchTimeout);
    };
  }, [cards.length]);

  const currentCard = cards[activeCard];
  const CardIcon = currentCard.icon;

  return (
    <section className="relative isolate overflow-hidden bg-background">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-80 w-80 rounded-full bg-emerald-500/10 blur-[100px]" />

      <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl items-center gap-16 px-4 pt-8 pb-4 sm:px-6 md:pt-12 md:pb-6 lg:grid-cols-2 lg:px-8">

        {/* Left Side: Hero Content */}
        <div className="relative z-10 flex flex-col items-start">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles size={16} />
            <span>{t.hero.dashboardTitle}</span>
          </div>

          <h1 className="text-4xl font-bold leading-[1.3] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {t.hero.title}
          </h1>

          <h2 className="mt-3 text-3xl font-bold leading-[1.3] tracking-tight text-primary sm:text-4xl lg:text-5xl">
            {t.hero.subtitle}
          </h2>

          <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            {t.hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            <Link
              href="/register"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-blue-700 px-7 py-4 font-semibold text-white shadow-lg shadow-primary/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/30"
            >
              {t.hero.primaryButton}
              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/demo"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-7 py-4 font-semibold text-foreground transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-primary/5"
            >
              <ShoppingBag size={19} />
              {t.hero.demoButton}
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Small Trust Points */}
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-primary" />
              POS Management
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-primary" />
              Inventory
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-primary" />
              Due Tracking
            </div>
          </div>
        </div>

        {/* Right Side: Animated Dashboard Illustration */}
        <div className="relative mx-auto w-full max-w-xl">

          {/* Background Decorative Circles */}
          <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-emerald-500/10 via-transparent to-blue-500/10 blur-2xl" />

          <div className="relative rounded-[28px] border border-border/70 bg-card/80 p-4 shadow-2xl shadow-primary/10 backdrop-blur-xl sm:p-7">

            {/* Dashboard Header */}
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  DokanPulse
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  {t.hero.dashboardTitle}
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-2 text-xs font-medium text-primary">
                <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                {t.hero.dashboardLabel}
              </div>
            </div>

            {/* Main Animated Card */}
            <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-2xl bg-muted/60 p-5 sm:p-8">

              {/* Soft Glow */}
              <div className="absolute h-48 w-48 rounded-full bg-primary/10 blur-3xl" />

              <div
                className={`relative w-full max-w-sm rounded-2xl border border-border/70 bg-card p-6 shadow-xl transition-all duration-700 ease-in-out ${
                  visible
                    ? "translate-y-0 scale-100 opacity-100"
                    : "-translate-y-6 scale-95 opacity-0"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`rounded-xl p-3 ${currentCard.bg}`}>
                    <CardIcon
                      size={26}
                      className={currentCard.color}
                    />
                  </div>

                  {currentCard.badge && (
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {currentCard.badge}
                    </span>
                  )}
                </div>

                <p className="mt-6 text-sm font-medium text-muted-foreground">
                  {currentCard.title}
                </p>

                <h3 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {currentCard.value}
                </h3>

                {currentCard.message && (
                  <p className="mt-3 text-sm font-semibold text-primary">
                    {currentCard.message}
                  </p>
                )}

                <p className="mt-3 text-sm text-muted-foreground">
                  {currentCard.description}
                </p>

                <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-2/3 rounded-full bg-primary transition-all duration-700" />
                </div>
              </div>
            </div>

            {/* Card Indicators */}
            <div className="mt-5 flex items-center justify-center gap-2">
              {cards.map((card, index) => (
                <button
                  key={card.title}
                  type="button"
                  aria-label={`Show ${card.title}`}
                  onClick={() => {
                    setVisible(false);

                    setTimeout(() => {
                      setActiveCard(index);
                      setVisible(true);
                    }, 300);
                  }}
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
