
"use client";

import { useEffect, useRef } from "react";

import {
  ArrowDownLeft,
  ArrowUpRight,
  Bell,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Search,
  ShieldCheck,
  UserRound,
  Wallet,
} from "lucide-react";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

const formatAmount = (amount: number, isBangla: boolean) =>
  `৳${amount.toLocaleString(isBangla ? "bn-BD" : "en-US")}`;

// Count Up Animation Component
function CountUpAmount({
  amount,
  isBangla,
  className,
  reduceMotion = false,
}: {
  amount: number;
  isBangla: boolean;
  className?: string;
  reduceMotion?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const count = useMotionValue(0);

  const displayValue = useTransform(count, (value) =>
    formatAmount(Math.round(value), isBangla)
  );

  useEffect(() => {
    if (!isInView) return;

    if (reduceMotion) {
      count.set(amount);
      return;
    }

    const controls = animate(count, amount, {
      duration: 1.6,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [isInView, amount, count, reduceMotion]);

  return (
    <motion.span ref={ref} className={className}>
      {displayValue}
    </motion.span>
  );
}

const features = [
  {
    key: "customer",
    icon: UserRound,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    key: "installment",
    icon: Wallet,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    key: "overview",
    icon: FileText,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    key: "reminder",
    icon: Bell,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
  {
    key: "search",
    icon: Search,
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
  },
  {
    key: "collection",
    icon: ShieldCheck,
    color: "text-pink-500",
    bg: "bg-pink-500/10",
  },
] as const;

export default function DueBookSection() {
  const language = useLanguageStore((state) => state.language);
  const t = getTranslation(language).dueBookSection;

  const isBangla = language === "bn";
  const reduceMotion = useReducedMotion();

  // Example bill calculation
  const totalBill = 1000;
  const initialPayment = 300;
  const installment = 200;

  const initialDue = totalBill - initialPayment;
  const remainingDue = initialDue - installment;

  const exampleRows = [
    {
      label: t.totalBill,
      amount: totalBill,
      color: "text-foreground",
    },
    {
      label: t.initialPayment,
      amount: initialPayment,
      color: "text-emerald-500",
    },
    {
      label: t.remainingDue,
      amount: initialDue,
      color: "text-orange-500",
    },
  ];

  return (
    <section
      id="dueBook"
      className="relative isolate scroll-mt-24 overflow-hidden bg-muted/30 pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-emerald-500/10 blur-[110px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-semibold text-primary sm:text-sm">
            <Wallet className="h-4 w-4" />
            {t.badge}
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {t.title}
            <span className="mt-2 block bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              {t.subtitle}
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8 lg:text-lg">
            {t.description}
          </p>
        </motion.div>

        {/* Main Preview */}
        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Left: Explanation */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="order-2 lg:order-1"
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10">
                <FileText className="h-5 w-5 text-emerald-500" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground sm:text-xl">
                  {t.exampleTitle}
                </h3>

                <p className="text-xs text-muted-foreground sm:text-sm">
                  {t.customerName}
                </p>
              </div>
            </div>

            <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {t.exampleDescription}
            </p>

            {/* Calculation Steps */}
            <div className="mt-7 space-y-3">
              {exampleRows.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                  className="flex items-center justify-between rounded-xl border border-border/70 bg-card/70 px-4 py-3"
                >
                  <span className="text-sm text-muted-foreground">
                    {item.label}
                  </span>

                  <CountUpAmount
                    amount={item.amount}
                    isBangla={isBangla}
                    reduceMotion={reduceMotion}
                    className={`text-sm font-bold sm:text-base ${item.color}`}
                  />
                </motion.div>
              ))}

              <div className="flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-4">
                <div>
                  <p className="text-sm font-bold text-foreground">
                    {t.remainingDue}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {t.installment}:{" "}
                    <CountUpAmount
                      amount={installment}
                      isBangla={isBangla}
                      reduceMotion={reduceMotion}
                    />
                  </p>
                </div>

                <CountUpAmount
                  amount={remainingDue}
                  isBangla={isBangla}
                  reduceMotion={reduceMotion}
                  className="text-xl font-extrabold text-emerald-500 sm:text-2xl"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Bill Preview */}
          <motion.div
            initial={
              reduceMotion ? false : { opacity: 0, y: 20, scale: 0.97 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative order-1 mx-auto w-full max-w-xl lg:order-2"
          >
            <div className="absolute inset-8 rounded-full bg-gradient-to-br from-emerald-500/15 to-blue-500/15 blur-[70px]" />

            <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xl shadow-black/5 sm:rounded-3xl">
              {/* Bill Header */}
              <div className="flex items-center justify-between border-b border-border px-4 py-4 sm:px-6 sm:py-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-blue-600 text-white">
                    <Wallet className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-foreground sm:text-base">
                      DokanPulse
                    </p>

                    <p className="text-[11px] text-muted-foreground sm:text-xs">
                      {t.billTitle}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg bg-emerald-500/10 px-2.5 py-1.5 text-[10px] font-semibold text-emerald-500 sm:text-xs">
                  {isBangla ? "বাকি বিল" : "Due Bill"}
                </div>
              </div>

              <div className="p-4 sm:p-6">
                {/* Customer */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <UserRound className="h-5 w-5 text-primary" />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-foreground sm:text-base">
                        {t.customerName}
                      </p>

                      <p className="mt-1 text-[10px] text-muted-foreground sm:text-xs">
                        {t.billNumber}: #DP-1001
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
                    <CalendarDays className="h-3.5 w-3.5" />

                    <span className="text-[10px] sm:text-xs">
                      {t.date}
                    </span>
                  </div>
                </div>

                {/* Bill Amount */}
                <div className="mt-6 rounded-xl bg-gradient-to-br from-primary/10 via-card to-blue-500/10 p-4 sm:p-5">
                  <p className="text-xs text-muted-foreground">
                    {t.totalBill}
                  </p>

                  <CountUpAmount
                    amount={totalBill}
                    isBangla={isBangla}
                    reduceMotion={reduceMotion}
                    className="mt-1 block text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
                  />

                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                    <div className="flex h-full">
                      <div
                        className="h-full bg-emerald-500"
                        style={{
                          width: `${(initialPayment / totalBill) * 100}%`,
                        }}
                      />

                      <div
                        className="h-full bg-orange-400"
                        style={{
                          width: `${(remainingDue / totalBill) * 100}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-2 text-[10px] sm:text-xs">
                    <span className="text-emerald-500">
                      {t.initialPayment}:{" "}
                      {formatAmount(initialPayment, isBangla)}
                    </span>

                    <span className="text-orange-500">
                      {t.remainingDue}:{" "}
                      {formatAmount(remainingDue, isBangla)}
                    </span>
                  </div>
                </div>

                {/* Payment History */}
                <div className="mt-6">
                  <div className="mb-4 flex items-center justify-between">
                    <h4 className="text-sm font-bold text-foreground">
                      {t.collectionTitle}
                    </h4>

                    <span className="text-[10px] font-semibold text-primary sm:text-xs">
                      {isBangla ? "২টি পেমেন্ট" : "2 Payments"}
                    </span>
                  </div>

                  <div className="space-y-4">
                    {/* Initial Payment */}
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/10">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-foreground">
                          {t.initialPayment}
                        </p>

                        <p className="text-[10px] text-muted-foreground">
                          {t.receipt} #001
                        </p>
                      </div>

                      <CountUpAmount
                        amount={initialPayment}
                        isBangla={isBangla}
                        reduceMotion={reduceMotion}
                        className="text-xs font-bold text-emerald-500"
                      />
                    </div>

                    {/* Installment */}
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/10">
                        <ArrowDownLeft className="h-4 w-4 text-emerald-500" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-foreground">
                          {t.installment}
                        </p>

                        <p className="text-[10px] text-muted-foreground">
                          {t.receipt} #002
                        </p>
                      </div>

                      <CountUpAmount
                        amount={installment}
                        isBangla={isBangla}
                        reduceMotion={reduceMotion}
                        className="text-xs font-bold text-emerald-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Remaining Due */}
                <div className="mt-6 flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3.5 sm:p-4">
                  <div>
                    <p className="text-xs font-semibold text-foreground">
                      {t.remainingDue}
                    </p>

                    <p className="mt-1 text-[10px] text-muted-foreground">
                      {t.paid}
                    </p>
                  </div>

                  <CountUpAmount
                    amount={remainingDue}
                    isBangla={isBangla}
                    reduceMotion={reduceMotion}
                    className="text-lg font-extrabold text-emerald-500 sm:text-xl"
                  />
                </div>
              </div>
            </div>

            {/* Floating Status Cards */}
            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-2 top-20 z-10 hidden items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 shadow-lg sm:flex sm:-left-5"
            >
              <Clock3 className="h-4 w-4 text-orange-500" />

              <span className="text-xs font-semibold text-foreground">
                {t.dueSoon}
              </span>
            </motion.div>

            <motion.div
              animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-4 -right-2 z-10 hidden items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 shadow-lg sm:flex sm:-right-5"
            >
              <CalendarDays className="h-4 w-4 text-red-500" />

              <span className="text-xs font-semibold text-foreground">
                {t.overdue}
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid gap-5 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {features.map((item, index) => {
            const Icon = item.icon;
            const content = t.features[item.key];

            return (
              <motion.div
                key={item.key}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group rounded-2xl border border-border/70 bg-card/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 motion-reduce:transform-none motion-reduce:transition-none sm:p-6"
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${item.bg} transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none`}
                >
                  <Icon className={`h-5 w-5 ${item.color}`} />
                </div>

                <h3 className="text-base font-bold text-foreground sm:text-lg">
                  {content.title}
                </h3>

                <p className="mt-2 text-xs leading-7 text-muted-foreground sm:text-sm">
                  {content.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Message */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mt-10 flex flex-col items-center justify-center gap-2 text-center sm:mt-14 sm:flex-row sm:gap-3"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />

          <p className="text-xs leading-6 text-muted-foreground sm:text-sm">
            {t.collectionDescription}
          </p>

          <ArrowUpRight className="hidden h-4 w-4 text-primary sm:block" />
        </motion.div>
      </div>
    </section>
  );
}
