
"use client";

import {
  ArrowUpRight,
  Bell,
  ChartNoAxesCombined,
  Package,
  ShoppingCart,
  Users,
  Wallet,
} from "lucide-react";

import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

export default function FeaturesSection() {
  const language = useLanguageStore((state) => state.language);
  const t = getTranslation(language);

  const features = [
    {
      key: "pos",
      icon: ShoppingCart,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      span: "lg:col-span-2",
    },
    {
      key: "inventory",
      icon: Package,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      span: "",
    },
    {
      key: "due",
      icon: Wallet,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
      span: "",
    },
    {
      key: "reports",
      icon: ChartNoAxesCombined,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      span: "lg:col-span-2",
    },
    {
      key: "staff",
      icon: Users,
      color: "text-cyan-500",
      bg: "bg-cyan-500/10",
      span: "",
    },
    {
      key: "notifications",
      icon: Bell,
      color: "text-pink-500",
      bg: "bg-pink-500/10",
      span: "lg:col-span-2",
    },
  ] as const;

  return (
    <section
      id="features"
      className="relative isolate overflow-hidden bg-muted/30 pt-10 pb-20 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-emerald-500/10 blur-[110px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 -z-10 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-semibold text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" />
            {t.featuresSection.badge}
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {t.featuresSection.title}
            <span className="mt-2 block text-primary">
              {t.featuresSection.subtitle}
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-muted-foreground sm:text-lg">
            {t.featuresSection.description}
          </p>
        </div>

        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const item = t.featuresSection.items[feature.key];

            return (
              <div
                key={feature.key}
                className={`group relative overflow-hidden rounded-3xl border border-border/70 bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8 ${feature.span}`}
              >
                {/* Animated Decorative Glow */}
                <div
                  style={{ animationDelay: `${index * 500}ms` }}
                  className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-primary/5 motion-safe:animate-[pulse_6s_ease-in-out_infinite] motion-reduce:animate-none"
                />

                <div className="relative flex h-full flex-col">

                  {/* Icon and Arrow */}
                  <div className="flex items-center justify-between">
                    <div
                      style={{ animationDelay: `${index * 350}ms` }}
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${feature.bg} motion-safe:animate-[pulse_4s_ease-in-out_infinite] motion-reduce:animate-none`}
                    >
                      <Icon size={27} className={feature.color} />
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                      <ArrowUpRight
                        size={20}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>

                  {/* Feature Content */}
                  <div className="mt-8">
                    <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Accent */}
                  <div className="mt-auto pt-8">
                    <div className="h-1 w-12 rounded-full bg-gradient-to-r from-primary to-blue-500 transition-all duration-300 group-hover:w-20" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
