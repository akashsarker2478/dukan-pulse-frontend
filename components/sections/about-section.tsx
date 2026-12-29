
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  ArrowUpRight,
  Bell,
  CheckCircle2,
  LayoutDashboard,
  Monitor,
  Package,
  ShoppingCart,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
  Wallet,
} from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

const highlights = [
  {
    key: "allInOne",
    icon: LayoutDashboard,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    key: "simple",
    icon: Sparkles,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    key: "access",
    icon: ShieldCheck,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    key: "devices",
    icon: Monitor,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
] as const;

const demoStats = [
  { sales: 25450, due: 8200, products: 128 },
  { sales: 26850, due: 7800, products: 130 },
  { sales: 27300, due: 7450, products: 132 },
];

const formatAmount = (amount: number, isBangla: boolean) =>
  `৳${amount.toLocaleString(isBangla ? "bn-BD" : "en-US")}`;

/* Shared laptop preview */
function LaptopPreview({
  isBangla,
  currentStats,
  activeCard,
  showNotification,
  notificationAmount,
  reduceMotion,
  compact = false,
}: {
  isBangla: boolean;
  currentStats: (typeof demoStats)[number];
  activeCard: number;
  showNotification: boolean;
  notificationAmount: number;
  reduceMotion: boolean | null;
  compact?: boolean;
}) {
  return (
    <div className="relative w-full">
      <div className="rounded-t-2xl border-[5px] border-b-0 border-slate-700 bg-slate-800 p-1.5 shadow-2xl dark:border-slate-600 sm:rounded-t-3xl sm:border-[8px] sm:p-2">
        <div className="absolute left-1/2 top-2 h-1 w-1 -translate-x-1/2 rounded-full bg-slate-500" />

        <div className="relative overflow-hidden rounded-t-lg bg-background">
          <div className="flex items-center justify-between border-b border-border px-3 py-2.5 sm:px-5 sm:py-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-blue-600 text-white">
                <ShoppingCart className="h-4 w-4" />
              </div>
              <span className="text-xs font-bold text-foreground sm:text-sm">
                DokanPulse
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-[9px] text-muted-foreground sm:text-xs">
                {isBangla ? "ড্যাশবোর্ড" : "Dashboard"}
              </span>
            </div>
          </div>

          <div className={`flex ${compact ? "min-h-[205px]" : "min-h-[225px] sm:min-h-[285px]"}`}>
            <div className="hidden w-12 shrink-0 border-r border-border bg-muted/40 p-2 sm:block sm:w-16">
              <div className="space-y-4">
                <div className="mx-auto h-7 w-7 rounded-lg bg-primary/15" />
                <div className="mx-auto h-5 w-5 rounded-md bg-muted-foreground/15" />
                <div className="mx-auto h-5 w-5 rounded-md bg-muted-foreground/15" />
                <div className="mx-auto h-5 w-5 rounded-md bg-muted-foreground/15" />
              </div>
            </div>

            <div className="relative min-w-0 flex-1 p-3 sm:p-5">
              <div className="mb-4">
                <p className="text-[10px] text-muted-foreground sm:text-xs">
                  {isBangla ? "স্বাগতম!" : "Welcome back!"}
                </p>
                <h3 className="mt-1 text-sm font-bold text-foreground sm:text-lg">
                  {isBangla ? "আপনার ব্যবসার চিত্র" : "Business Overview"}
                </h3>
              </div>

              <div className="relative grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  {
                    icon: ShoppingCart,
                    label: isBangla ? "বিক্রি" : "Sales",
                    value: formatAmount(currentStats.sales, isBangla),
                    color: "text-emerald-500",
                    bg: "bg-emerald-500/10",
                  },
                  {
                    icon: Package,
                    label: isBangla ? "পণ্য" : "Products",
                    value: currentStats.products.toString(),
                    color: "text-blue-500",
                    bg: "bg-blue-500/10",
                  },
                  {
                    icon: Wallet,
                    label: isBangla ? "বাকি" : "Due",
                    value: formatAmount(currentStats.due, isBangla),
                    color: "text-orange-500",
                    bg: "bg-orange-500/10",
                  },
                ].map((stat, index) => {
                  const Icon = stat.icon;

                  return (
                    <motion.div
                      key={stat.label}
                      animate={{
                        borderColor:
                          activeCard === index
                            ? "rgba(16,185,129,0.65)"
                            : "var(--border)",
                        backgroundColor:
                          activeCard === index
                            ? "rgba(16,185,129,0.06)"
                            : "var(--card)",
                        scale: activeCard === index ? 1.035 : 1,
                      }}
                      transition={{ duration: 0.2 }}
                      className="min-w-0 rounded-lg border border-border/70 p-2 sm:rounded-xl sm:p-3"
                    >
                      <div className={`mb-2 flex h-6 w-6 items-center justify-center rounded-md ${stat.bg}`}>
                        <Icon className={`h-3.5 w-3.5 ${stat.color}`} />
                      </div>

                      <p className="truncate text-[9px] text-muted-foreground sm:text-xs">
                        {stat.label}
                      </p>

                      <AnimatePresence mode="wait">
                        <motion.p
                          key={stat.value}
                          initial={reduceMotion ? false : { opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.18 }}
                          className="mt-1 truncate text-[10px] font-bold text-foreground sm:text-sm"
                        >
                          {stat.value}
                        </motion.p>
                      </AnimatePresence>
                    </motion.div>
                  );
                })}

                {!reduceMotion && (
                  <motion.div
                    initial={false}
                    animate={{
                      left: `${19 + activeCard * 31}%`,
                      top: "56%",
                    }}
                    transition={{ duration: 0.55, ease: "easeInOut" }}
                    className="pointer-events-none absolute z-20"
                  >
                    <svg
                      width="19"
                      height="23"
                      viewBox="0 0 19 23"
                      fill="none"
                      className="-translate-x-1 -translate-y-1 drop-shadow-md"
                    >
                      <path
                        d="M2 1L2 17L6.5 13L10 21L13 19.5L10 12L16 12L2 1Z"
                        fill="#ffffff"
                        stroke="#111827"
                        strokeWidth="1.4"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                )}
              </div>

              <div className="mt-3 rounded-lg border border-border/70 p-3 sm:mt-4 sm:rounded-xl sm:p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[10px] font-bold text-foreground sm:text-xs">
                    {isBangla ? "সাম্প্রতিক কার্যক্রম" : "Recent Activity"}
                  </p>
                  <span className="text-[9px] text-primary">
                    {isBangla ? "সব দেখুন" : "View All"}
                  </span>
                </div>

                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="mb-2 flex items-center gap-2 last:mb-0"
                  >
                    <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/10">
                      <ShoppingCart className="h-3 w-3 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="h-1.5 w-3/4 rounded-full bg-muted-foreground/20" />
                      <div className="mt-1.5 h-1 w-1/2 rounded-full bg-muted-foreground/10" />
                    </div>
                    <div className="h-2 w-10 rounded-full bg-emerald-500/20" />
                  </div>
                ))}
              </div>

              <AnimatePresence>
                {showNotification && !reduceMotion && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                    className="absolute bottom-3 right-3 z-30 flex max-w-[190px] items-center gap-2 rounded-xl border border-border bg-card p-2.5 shadow-xl sm:bottom-5 sm:right-5 sm:max-w-[220px]"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10">
                      <Bell className="h-4 w-4 text-emerald-500" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] font-bold text-foreground sm:text-[10px]">
                        {isBangla ? "নতুন অর্ডার!" : "New Order!"}
                      </p>
                      <p className="text-[9px] text-muted-foreground">
                        {formatAmount(notificationAmount, isBangla)}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto h-3 w-[108%] -translate-x-[3.7%] rounded-b-xl bg-gradient-to-b from-slate-400 to-slate-600 shadow-lg sm:h-4">
        <div className="mx-auto h-1 w-1/5 rounded-b-lg bg-slate-500/70" />
      </div>
    </div>
  );
}

/* Shared tablet preview */
function TabletPreview({
  isBangla,
  currentStats,
}: {
  isBangla: boolean;
  currentStats: (typeof demoStats)[number];
}) {
  return (
    <div className="overflow-hidden rounded-xl border-[7px] border-slate-700 bg-slate-800 p-1.5 shadow-xl">
      <div className="overflow-hidden rounded-lg bg-background">
        <div className="flex items-center justify-between border-b border-border px-3 py-2.5">
          <span className="text-xs font-bold text-foreground">DokanPulse</span>
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
        </div>

        <div className="space-y-3 p-3 sm:p-4">
          <div>
            <p className="text-[10px] text-muted-foreground">
              {isBangla ? "স্বাগতম!" : "Welcome back!"}
            </p>
            <p className="mt-1 text-sm font-bold text-foreground">
              {isBangla ? "স্টক ব্যবস্থাপনা" : "Inventory Management"}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-border p-2">
              <Package className="mb-2 h-4 w-4 text-blue-500" />
              <p className="text-[9px] text-muted-foreground">
                {isBangla ? "মোট পণ্য" : "Products"}
              </p>
              <p className="text-sm font-bold text-foreground">
                {currentStats.products}
              </p>
            </div>

            <div className="rounded-lg border border-border p-2">
              <ShoppingCart className="mb-2 h-4 w-4 text-emerald-500" />
              <p className="text-[9px] text-muted-foreground">
                {isBangla ? "স্টকে আছে" : "In Stock"}
              </p>
              <p className="text-sm font-bold text-foreground">
                {currentStats.products - 16}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-border p-3">
            <p className="mb-3 text-xs font-bold text-foreground">
              {isBangla ? "সাম্প্রতিক পণ্য" : "Recent Products"}
            </p>

            {[
              { name: isBangla ? "মিনিকেট চাল" : "Miniket Rice", stock: 24 },
              { name: isBangla ? "সয়াবিন তেল" : "Soybean Oil", stock: 18 },
              { name: isBangla ? "চিনি" : "Sugar", stock: 32 },
            ].map((product) => (
              <div
                key={product.name}
                className="mb-2 flex items-center justify-between last:mb-0"
              >
                <span className="text-[10px] text-muted-foreground">
                  {product.name}
                </span>
                <span className="text-[10px] font-semibold text-emerald-500">
                  {product.stock}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* Shared phone preview */
function PhonePreview({
  isBangla,
  currentStats,
}: {
  isBangla: boolean;
  currentStats: (typeof demoStats)[number];
}) {
  return (
    <div className="mx-auto w-full max-w-[190px] rounded-[2rem] border-[7px] border-slate-700 bg-slate-800 p-1.5 shadow-xl">
      <div className="overflow-hidden rounded-[1.4rem] bg-background">
        <div className="mx-auto mt-1.5 h-1 w-8 rounded-full bg-slate-700 dark:bg-slate-500" />

        <div className="px-3 pb-5 pt-3">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[9px] font-bold text-foreground">
              DokanPulse
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>

          <div className="mb-3 rounded-xl bg-gradient-to-br from-emerald-500/15 to-blue-500/15 p-3">
            <p className="text-[9px] text-muted-foreground">
              {isBangla ? "আজকের বিক্রি" : "Today's Sales"}
            </p>
            <p className="mt-1 text-base font-bold text-foreground">
              {formatAmount(currentStats.sales, isBangla)}
            </p>

            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <motion.div
                initial={{ width: "55%" }}
                animate={{ width: ["55%", "85%", "70%"] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="h-full rounded-full bg-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-orange-500/10 p-2">
              <Wallet className="mb-2 h-4 w-4 text-orange-500" />
              <p className="text-[8px] text-muted-foreground">
                {isBangla ? "বাকি" : "Due"}
              </p>
              <p className="mt-1 text-xs font-bold text-foreground">
                {formatAmount(currentStats.due, isBangla)}
              </p>
            </div>

            <div className="rounded-lg bg-blue-500/10 p-2">
              <ShoppingCart className="mb-2 h-4 w-4 text-blue-500" />
              <p className="text-[8px] text-muted-foreground">
                {isBangla ? "অর্ডার" : "Orders"}
              </p>
              <p className="mt-1 text-xs font-bold text-foreground">
                {isBangla ? "১২" : "12"}
              </p>
            </div>
          </div>

          <div className="mt-3 rounded-lg border border-border p-2.5">
            <p className="mb-2 text-[9px] font-bold text-foreground">
              {isBangla ? "সাম্প্রতিক বিক্রি" : "Recent Sales"}
            </p>

            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-500/10">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[8px] text-muted-foreground">
                  {isBangla ? "অর্ডার সম্পন্ন" : "Order Completed"}
                </p>
                <p className="text-[9px] font-bold text-foreground">
                  ৳১,২০০
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AboutSection() {
  const language = useLanguageStore((state) => state.language);
  const t = getTranslation(language).aboutSection;

  const isBangla = language === "bn";
  const reduceMotion = useReducedMotion();

  const [activeCard, setActiveCard] = useState(0);
  const [statsIndex, setStatsIndex] = useState(0);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationAmount, setNotificationAmount] = useState(1200);

  const currentStats = demoStats[statsIndex];

  useEffect(() => {
    if (reduceMotion) return;

    const cardInterval = window.setInterval(() => {
      setActiveCard((previous) => (previous + 1) % 3);
    }, 1600);

    const statsInterval = window.setInterval(() => {
      setStatsIndex((previous) => (previous + 1) % demoStats.length);
    }, 3200);

    const notificationInterval = window.setInterval(() => {
      setShowNotification(true);

      setNotificationAmount((previous) =>
        previous === 1200 ? 1850 : 1200,
      );
    }, 5500);

    const notificationTimeout = window.setInterval(() => {
      setShowNotification(false);
    }, 5500);

    return () => {
      window.clearInterval(cardInterval);
      window.clearInterval(statsInterval);
      window.clearInterval(notificationInterval);
      window.clearInterval(notificationTimeout);
    };
  }, [reduceMotion]);

  return (
    <section
      id="about"
      className="relative isolate scroll-mt-24 overflow-hidden bg-background pt-6 pb-16 sm:pt-8 sm:pb-20 lg:pt-10 lg:pb-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-emerald-500/10 blur-[110px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Left Content */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-semibold text-primary">
              <span className="h-2 w-2 rounded-full bg-primary motion-safe:animate-pulse" />
              {t.badge}
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {t.title}
              <span className="mt-2 block bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                {t.subtitle}
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              {t.description}
            </p>

            {/* Highlights */}
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                const content = t.highlights[item.key];

                return (
                  <motion.div
                    key={item.key}
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="group flex gap-4"
                  >
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${item.bg} transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none`}>
                      <Icon className={`h-6 w-6 ${item.color}`} />
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-foreground">
                        {content.title}
                      </h3>
                      <p className="mt-1 text-sm leading-7 text-muted-foreground">
                        {content.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Device Illustration */}
          <div className="relative mx-auto w-full max-w-2xl">
            <div className="absolute inset-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 blur-[70px]" />

            {/* Desktop: Overlapping Devices */}
            <div className="relative hidden sm:block">
              {/* Floating Label */}
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -left-4 top-8 z-30 flex items-center gap-2 rounded-xl border border-border/70 bg-card/95 px-4 py-2.5 shadow-xl backdrop-blur-xl"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span className="text-sm font-semibold text-foreground">
                  {isBangla ? "সব ডিভাইসে ব্যবহারযোগ্য" : "Works Across Devices"}
                </span>
              </motion.div>

              {/* Laptop */}
              <div className="relative z-10 mx-auto w-[92%] pt-12">
                <LaptopPreview
                  isBangla={isBangla}
                  currentStats={currentStats}
                  activeCard={activeCard}
                  showNotification={showNotification}
                  notificationAmount={notificationAmount}
                  reduceMotion={reduceMotion}
                />
              </div>

              {/* Tablet */}
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-5 -left-5 z-20 w-[30%] lg:w-[32%]"
              >
                <TabletPreview
                  isBangla={isBangla}
                  currentStats={currentStats}
                />
              </motion.div>

              {/* Mobile */}
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute -bottom-8 -right-2 z-20 w-[23%] lg:w-[25%]"
              >
                <PhonePreview
                  isBangla={isBangla}
                  currentStats={currentStats}
                />
              </motion.div>

              {/* Desktop Device Labels */}
              <div className="mt-12 flex justify-center gap-5">
                {[
                  { icon: Monitor, label: isBangla ? "কম্পিউটার" : "Computer" },
                  { icon: Tablet, label: isBangla ? "ট্যাবলেট" : "Tablet" },
                  { icon: Smartphone, label: isBangla ? "মোবাইল" : "Mobile" },
                ].map((device) => {
                  const Icon = device.icon;

                  return (
                    <div
                      key={device.label}
                      className="flex items-center gap-1.5 text-muted-foreground"
                    >
                      <Icon className="h-5 w-5 text-primary" />
                      <span className="text-xs font-semibold">
                        {device.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mobile: Separate Device Layout */}
            <div className="space-y-10 sm:hidden">
              {/* Laptop */}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
                transition={{
                  opacity: { duration: 0.5 },
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                }}
              >
                <div className="mb-3 flex items-center gap-2">
                  <Monitor className="h-5 w-5 text-primary" />
                  <h3 className="text-sm font-bold text-foreground">
                    {isBangla ? "কম্পিউটার ভিউ" : "Computer View"}
                  </h3>
                </div>

                <LaptopPreview
                  isBangla={isBangla}
                  currentStats={currentStats}
                  activeCard={activeCard}
                  showNotification={showNotification}
                  notificationAmount={notificationAmount}
                  reduceMotion={reduceMotion}
                  compact
                />
              </motion.div>

              {/* Tablet */}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
                transition={{
                  opacity: { duration: 0.5 },
                  y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
                }}
              >
                <div className="mb-3 flex items-center gap-2">
                  <Tablet className="h-5 w-5 text-primary" />
                  <h3 className="text-sm font-bold text-foreground">
                    {isBangla ? "ট্যাবলেট ভিউ" : "Tablet View"}
                  </h3>
                </div>

                <div className="mx-auto max-w-[340px]">
                  <TabletPreview
                    isBangla={isBangla}
                    currentStats={currentStats}
                  />
                </div>
              </motion.div>

              {/* Mobile */}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
                transition={{
                  opacity: { duration: 0.5 },
                  y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                }}
              >
                <div className="mb-3 flex items-center gap-2">
                  <Smartphone className="h-5 w-5 text-primary" />
                  <h3 className="text-sm font-bold text-foreground">
                    {isBangla ? "মোবাইল ভিউ" : "Mobile View"}
                  </h3>
                </div>

                <PhonePreview
                  isBangla={isBangla}
                  currentStats={currentStats}
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Demo CTA */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mt-16 overflow-hidden rounded-3xl border border-primary/15 bg-gradient-to-r from-primary/10 via-card to-blue-500/10 px-6 py-8 text-center shadow-sm sm:mt-20 sm:px-10 sm:py-10"
        >
          <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            {isBangla
              ? "আপনার দোকানে DokanPulse কীভাবে কাজ করে দেখুন"
              : "See How DokanPulse Works for Your Shop"}
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            {isBangla
              ? "বিক্রি, পণ্যের স্টক এবং কাস্টমারের বাকি হিসাব—সবকিছু কীভাবে সহজে পরিচালনা করবেন, ডেমোতে দেখে নিন।"
              : "Explore how you can manage sales, product stock, and customer dues more easily—all in one place."}
          </p>

          <Link
            href="/demo"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 motion-reduce:transform-none motion-reduce:transition-none"
          >
            {isBangla
              ? "ডেমো অ্যাকাউন্টে প্রবেশ করুন →"
              : "Explore Demo Accounts →"}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
