
"use client";

import {
  ArrowRight,
  Check,
  Crown,
  LockKeyhole,
  ShieldCheck,
  Store,
  Users,
  X,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
    },
  },
};

export default function RolesSection() {
  const { language } = useLanguageStore();
  const t = getTranslation(language).rolesSection;
  const shouldReduceMotion = useReducedMotion();

  const ownerFeatures = [
    { label: t.owner.sales, allowed: true },
    { label: t.owner.bills, allowed: true },
    { label: t.owner.profit, allowed: true },
    { label: t.owner.purchasePrice, allowed: true },
    { label: t.owner.due, allowed: true },
    { label: t.owner.lowStock, allowed: true },
    { label: t.owner.topProducts, allowed: true },
    { label: t.owner.pos, allowed: true },
    { label: t.owner.staff, allowed: true },
    { label: t.owner.products, allowed: true },
    { label: t.owner.multipleStores, allowed: true },
  ];

  const staffFeatures = [
    { label: t.staff.sales, allowed: true },
    { label: t.staff.bills, allowed: true },
    { label: t.staff.profit, allowed: false },
    { label: t.staff.purchasePrice, allowed: false },
    { label: t.staff.due, allowed: true },
    { label: t.staff.lowStock, allowed: true },
    { label: t.staff.topProducts, allowed: false },
    { label: t.staff.pos, allowed: true },
    { label: t.staff.staff, allowed: false },
    { label: t.staff.products, allowed: false },
    { label: t.staff.multipleStores, allowed: false },
  ];

  const sectionAnimation = shouldReduceMotion
    ? {}
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.15 },
      };

  return (
    <section
      id="roles"
      className="relative isolate scroll-mt-24 overflow-hidden bg-background pt-8 pb-6 sm:pt-10 sm:pb-8 lg:pt-12 lg:pb-10"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-blue-500/5 blur-3xl"
      />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          {...sectionAnimation}
          variants={itemVariants}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-16"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-semibold text-primary">
            <ShieldCheck className="h-4 w-4" />
            {t.badge}
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            {t.title}
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
            {t.description}
          </p>
        </motion.div>

        {/* Role Cards */}
        <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Owner Card */}
          <motion.div
            {...sectionAnimation}
            variants={itemVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -5 }}
            transition={{ duration: 0.25 }}
            className="group relative overflow-hidden rounded-3xl border border-primary/25 bg-card p-5 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/5 sm:p-7 lg:p-8"
          >
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-primary/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary sm:h-14 sm:w-14">
                  <Crown className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                    {t.owner.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t.owner.subtitle}
                  </p>
                </div>
              </div>

              <div className="mb-6 flex items-center gap-2 rounded-xl bg-primary/5 px-4 py-3 text-sm font-medium text-primary">
                <Store className="h-4 w-4 shrink-0" />
                {t.owner.highlight}
              </div>

              <div className="space-y-3">
                <h4 className="mb-3 text-sm font-semibold text-foreground">
                  {t.accessTitle}
                </h4>

                {ownerFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.label}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: shouldReduceMotion ? 0 : index * 0.045,
                    }}
                    className="flex items-start gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-muted/60"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>

                    <span className="text-sm leading-6 text-foreground">
                      {feature.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Staff Card */}
          <motion.div
            {...sectionAnimation}
            variants={itemVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -5 }}
            transition={{ duration: 0.25 }}
            className="group relative overflow-hidden rounded-3xl border border-blue-500/20 bg-card p-5 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-blue-500/5 sm:p-7 lg:p-8"
          >
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500 sm:h-14 sm:w-14">
                  <Users className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                    {t.staff.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t.staff.subtitle}
                  </p>
                </div>
              </div>

              <div className="mb-6 flex items-center gap-2 rounded-xl bg-blue-500/5 px-4 py-3 text-sm font-medium text-blue-500">
                <LockKeyhole className="h-4 w-4 shrink-0" />
                {t.staff.highlight}
              </div>

              <div className="space-y-3">
                <h4 className="mb-3 text-sm font-semibold text-foreground">
                  {t.accessTitle}
                </h4>

                {staffFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.label}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: shouldReduceMotion ? 0 : index * 0.045,
                    }}
                    className="flex items-start gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-muted/60"
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        feature.allowed
                          ? "bg-blue-500/10 text-blue-500"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {feature.allowed ? (
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      ) : (
                        <X className="h-3.5 w-3.5" strokeWidth={2.5} />
                      )}
                    </span>

                    <span
                      className={`text-sm leading-6 ${
                        feature.allowed
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      {feature.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Note */}
        <motion.div
          {...sectionAnimation}
          variants={itemVariants}
          className="mx-auto mt-10 flex max-w-2xl items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4 sm:mt-12 sm:p-5"
        >
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

          <p className="text-sm leading-6 text-muted-foreground">
            {t.note}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
