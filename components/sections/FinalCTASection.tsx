
"use client";

import Link from "next/link";
import {
  ArrowRight,
  Package,
  ShoppingCart,
  Wallet,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

export default function FinalCTASection() {
  const { language } = useLanguageStore();
  const t = getTranslation(language).finalCTASection;
  const shouldReduceMotion = useReducedMotion();

  const floatingItems = [
    {
      icon: ShoppingCart,
      className: "left-[8%] top-[22%]",
      delay: 0,
    },
    {
      icon: Package,
      className: "right-[9%] top-[18%]",
      delay: 0.2,
    },
    {
      icon: Wallet,
      className: "bottom-[15%] right-[18%]",
      delay: 0.4,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="relative isolate overflow-hidden rounded-3xl border border-primary/15 bg-gradient-to-br from-primary/[0.09] via-card to-blue-500/[0.07] px-5 py-12 shadow-sm sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          {/* Decorative background */}
          <div className="pointer-events-none absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -right-20 -z-10 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:20px_20px]" />

          {/* Floating icons */}
          {!shouldReduceMotion &&
            floatingItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{
                    opacity: 1,
                    y: [0, -10, 0],
                  }}
                  transition={{
                    opacity: { duration: 0.6, delay: item.delay },
                    y: {
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: item.delay,
                    },
                  }}
                  className={`pointer-events-none absolute hidden h-12 w-12 items-center justify-center rounded-2xl border border-border/70 bg-card/80 text-primary shadow-lg backdrop-blur-sm md:flex ${item.className}`}
                >
                  <Icon size={21} />
                </motion.div>
              );
            })}

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={
              shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
            }
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Sparkles size={16} />
              {t.badge}
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {t.title}
            </h2>

            <p className="mt-4 text-xl font-semibold leading-relaxed text-primary sm:text-2xl">
              {t.highlight}
            </p>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              {t.description}
            </p>

            {/* Benefits */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {[
                { icon: ShoppingCart, label: t.benefits.pos },
                { icon: Package, label: t.benefits.inventory },
                { icon: Wallet, label: t.benefits.due },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex items-center gap-2 rounded-full border border-border/80 bg-background/70 px-4 py-2 text-sm text-foreground shadow-sm"
                  >
                    <Icon size={16} className="text-primary" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>

            {/* CTA Button */}
            <div className="mt-9">
              <Link
                href="/register"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                {t.button}
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <p className="mt-3 text-xs text-muted-foreground sm:text-sm">
                {t.buttonNote}
              </p>
            </div>

            <p className="mt-6 text-xs leading-6 text-muted-foreground">
              {t.approvalNote}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
