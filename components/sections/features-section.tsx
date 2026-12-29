
"use client";

import {
  AlertTriangle,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  ChartNoAxesCombined,
  Package,
  Search,
  ShoppingCart,
  Users,
  Wallet,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

export default function FeaturesSection() {
  const language = useLanguageStore((state) => state.language);
  const t = getTranslation(language);
  const isBangla = language === "bn";
  const reduceMotion = useReducedMotion();

  // ভাষা অনুযায়ী সংখ্যা দেখানোর ফাংশন
  const formatNumber = (value: number) =>
    new Intl.NumberFormat(isBangla ? "bn-BD" : "en-US").format(value);

  // ভাষা অনুযায়ী টাকার অঙ্ক দেখানোর ফাংশন
  const formatMoney = (value: number) => `৳${formatNumber(value)}`;

  const features = [
    { key: "pos" },
    { key: "inventory" },
    { key: "lowStock" },
    { key: "due" },
    { key: "reports" },
    { key: "staff" },
    { key: "notifications" },
  ] as const;

  const cardAnimation = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.45, ease: "easeOut" as const },
      };

  const profitBars = [
    { height: 42, nextHeight: 55 },
    { height: 65, nextHeight: 52 },
    { height: 48, nextHeight: 68 },
    { height: 82, nextHeight: 70 },
    { height: 58, nextHeight: 76 },
    { height: 92, nextHeight: 82 },
    { height: 72, nextHeight: 88 },
  ];

  return (
    <section
      id="features"
      className="relative isolate overflow-hidden bg-muted/30 pt-10 pb-10 sm:pt-12 sm:pb-12 lg:pt-14 lg:pb-14"
    >
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-emerald-500/10 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 -z-10 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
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

          <p className="mt-5 text-base leading-8 text-muted-foreground sm:text-lg">
            {t.featuresSection.description}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-flow-row-dense grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const item =
              feature.key === "lowStock"
                ? {
                    title: isBangla ? "লো স্টক অ্যালার্ট" : "Low Stock Alert",
                    description: isBangla
                      ? "পণ্যের স্টক নির্ধারিত সীমার নিচে নেমে গেলে সতর্কবার্তা পান, যাতে সময়মতো নতুন পণ্য সংগ্রহ করতে পারেন।"
                      : "Get notified when product stock falls below the set limit, so you can restock on time.",
                  }
                : t.featuresSection.items[feature.key];

            return (
              <motion.article
                key={feature.key}
                {...cardAnimation}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.2 }}
                className={`group relative overflow-hidden rounded-3xl border border-border/70 bg-card p-5 shadow-sm transition-colors duration-200 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 sm:p-6 ${
                  feature.key === "pos" || feature.key === "reports"
                    ? "lg:col-span-2"
                    : ""
                }`}
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-primary/5 blur-2xl transition-colors group-hover:bg-primary/10" />

                <div className="relative">
                  {/* POS Preview */}
                  {feature.key === "pos" && (
                    <div className="mb-6 overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
                      <div className="flex items-center justify-between border-b border-border px-3 py-2.5 sm:px-4">
                        <div className="flex items-center gap-2">
                          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                            <ShoppingCart size={15} />
                          </div>
                          <span className="text-xs font-bold text-foreground">
                            {isBangla ? "নতুন বিক্রি" : "New Sale"}
                          </span>
                        </div>
                        <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[9px] font-semibold text-emerald-600 dark:text-emerald-400">
                          {isBangla ? "POS সক্রিয়" : "POS Active"}
                        </span>
                      </div>

                      <div className="grid gap-3 p-3 sm:grid-cols-[1.3fr_0.8fr] sm:p-4">
                        <div>
                          <div className="mb-2 flex items-center gap-2 rounded-lg border border-border bg-muted/30 px-2.5 py-2">
                            <Search size={13} className="text-muted-foreground" />
                            <span className="text-[10px] text-muted-foreground">
                              {isBangla ? "পণ্য খুঁজুন..." : "Search products..."}
                            </span>
                          </div>

                          {[
                            {
                              name: isBangla ? "মিনিকেট চাল" : "Miniket Rice",
                              price: 750,
                            },
                            {
                              name: isBangla ? "সয়াবিন তেল" : "Soybean Oil",
                              price: 180,
                            },
                            {
                              name: isBangla ? "চিনি" : "Sugar",
                              price: 140,
                            },
                          ].map((product, index) => (
                            <motion.div
                              key={product.name}
                              animate={
                                reduceMotion
                                  ? undefined
                                  : {
                                      backgroundColor: [
                                        "transparent",
                                        "rgba(16,185,129,0.07)",
                                        "transparent",
                                      ],
                                    }
                              }
                              transition={{
                                duration: 3,
                                delay: index * 0.7,
                                repeat: Infinity,
                                repeatDelay: 2,
                              }}
                              className="flex items-center justify-between rounded-lg px-2.5 py-2"
                            >
                              <div className="flex items-center gap-2">
                                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10">
                                  <Package size={13} className="text-primary" />
                                </div>
                                <span className="text-[10px] font-medium text-foreground sm:text-xs">
                                  {product.name}
                                </span>
                              </div>
                              <span className="text-[10px] font-semibold text-foreground">
                                {formatMoney(product.price)}
                              </span>
                            </motion.div>
                          ))}
                        </div>

                        <div className="rounded-xl border border-border bg-muted/20 p-3">
                          <div className="mb-3 flex items-center gap-2">
                            <ShoppingCart size={13} className="text-primary" />
                            <span className="text-[10px] font-bold text-foreground">
                              {isBangla ? "কার্ট" : "Cart"}
                            </span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-[9px] text-muted-foreground">
                              <span>{isBangla ? "৩টি পণ্য" : "3 items"}</span>
                              <span>{formatMoney(1070)}</span>
                            </div>
                            <div className="h-px bg-border" />
                            <div className="flex justify-between text-[10px] font-bold text-foreground">
                              <span>Total</span>
                              <span>{formatMoney(1070)}</span>
                            </div>
                            <div className="rounded-lg bg-primary px-2 py-2 text-center text-[9px] font-semibold text-primary-foreground">
                              {isBangla ? "বিক্রি সম্পন্ন করুন" : "Complete Sale"}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Inventory Preview */}
                  {feature.key === "inventory" && (
                    <div className="mb-6 rounded-2xl border border-border bg-background p-4 shadow-sm">
                      <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Package size={16} className="text-emerald-500" />
                          <span className="text-xs font-bold text-foreground">
                            {isBangla ? "পণ্যের স্টক" : "Product Stock"}
                          </span>
                        </div>
                        <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[9px] text-emerald-600 dark:text-emerald-400">
                          {isBangla ? "আপডেট" : "Updated"}
                        </span>
                      </div>

                      <div className="mb-3 grid grid-cols-2 gap-2">
                        <div className="rounded-xl bg-blue-500/10 p-3">
                          <p className="text-[9px] text-muted-foreground">
                            {isBangla ? "মোট পণ্য" : "Total Products"}
                          </p>
                          <p className="mt-1 text-xl font-bold text-foreground">
                            {formatNumber(128)}
                          </p>
                        </div>
                        <div className="rounded-xl bg-emerald-500/10 p-3">
                          <p className="text-[9px] text-muted-foreground">
                            {isBangla ? "স্টকে আছে" : "In Stock"}
                          </p>
                          <p className="mt-1 text-xl font-bold text-foreground">
                            {formatNumber(112)}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {[
                          {
                            name: isBangla ? "মিনিকেট চাল" : "Miniket Rice",
                            stock: 24,
                          },
                          {
                            name: isBangla ? "সয়াবিন তেল" : "Soybean Oil",
                            stock: 18,
                          },
                        ].map((product) => (
                          <div
                            key={product.name}
                            className="flex items-center justify-between text-[10px]"
                          >
                            <span className="text-muted-foreground">
                              {product.name}
                            </span>
                            <span className="font-semibold text-foreground">
                              {formatNumber(product.stock)}{" "}
                              {isBangla ? "টি" : "units"}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Low Stock Preview */}
                  {feature.key === "lowStock" && (
                    <div className="mb-6 rounded-2xl border border-border bg-background p-4 shadow-sm">
                      <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <AlertTriangle size={16} className="text-amber-500" />
                          <span className="text-xs font-bold text-foreground">
                            {isBangla ? "স্টক সতর্কতা" : "Stock Alert"}
                          </span>
                        </div>
                        <span className="rounded-full bg-amber-500/10 px-2 py-1 text-[9px] font-semibold text-amber-600 dark:text-amber-400">
                          {isBangla ? "কম স্টক" : "Low Stock"}
                        </span>
                      </div>

                      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3">
                        <div className="flex items-start gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10">
                            <Package size={18} className="text-amber-500" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-foreground">
                              {isBangla ? "মিনিকেট চাল" : "Miniket Rice"}
                            </p>
                            <p className="mt-1 text-[10px] text-muted-foreground">
                              {isBangla
                                ? "পণ্যের স্টক নির্ধারিত সীমার নিচে"
                                : "Product stock is below the set limit"}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between rounded-lg bg-background px-3 py-2">
                          <span className="text-[10px] text-muted-foreground">
                            {isBangla ? "বর্তমান স্টক" : "Current Stock"}
                          </span>
                          <span className="text-sm font-bold text-amber-600 dark:text-amber-400">
                            {formatNumber(3)} {isBangla ? "টি" : "units"}
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center gap-2 text-[10px] text-muted-foreground">
                        <Bell size={12} className="text-amber-500" />
                        {isBangla
                          ? "একবার সতর্কবার্তা পাঠানো হয়"
                          : "A one-time alert is sent"}
                      </div>
                    </div>
                  )}

                  {/* Due Preview */}
                  {feature.key === "due" && (
                    <div className="mb-6 rounded-2xl border border-border bg-background p-4 shadow-sm">
                      <div className="mb-4 flex items-center gap-2">
                        <Wallet size={16} className="text-orange-500" />
                        <span className="text-xs font-bold text-foreground">
                          {isBangla ? "বাকি হিসাব" : "Due Overview"}
                        </span>
                      </div>

                      <div className="rounded-xl bg-orange-500/10 p-4">
                        <p className="text-[10px] text-muted-foreground">
                          {isBangla ? "মোট বাকি" : "Total Due"}
                        </p>
                        <p className="mt-1 text-2xl font-bold text-foreground">
                          {formatMoney(8200)}
                        </p>
                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-orange-500/15">
                          <motion.div
                            initial={{ width: "0%" }}
                            whileInView={{ width: "72%" }}
                            viewport={{ once: true }}
                            transition={{ duration: reduceMotion ? 0 : 0.9 }}
                            className="h-full rounded-full bg-orange-500"
                          />
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between text-[10px]">
                        <span className="text-muted-foreground">
                          {isBangla ? "আদায় হয়েছে" : "Collected"}
                        </span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          {formatMoney(5800)}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Reports Preview */}
                  {feature.key === "reports" && (
                    <div className="mb-6 rounded-2xl border border-border bg-background p-4 shadow-sm">
                      <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <ChartNoAxesCombined size={16} className="text-purple-500" />
                          <span className="text-xs font-bold text-foreground">
                            {isBangla ? "বিক্রি ও লাভের রিপোর্ট" : "Sales & Profit Report"}
                          </span>
                        </div>
                        <span className="text-[9px] text-muted-foreground">
                          {isBangla ? "এই সপ্তাহ" : "This Week"}
                        </span>
                      </div>

                      <div className="flex h-28 items-end gap-2 border-b border-border/70 px-2">
                        {profitBars.map((bar, index) => (
                          <div
                            key={index}
                            className="flex h-full flex-1 items-end"
                          >
                            <motion.div
                              initial={{ height: `${bar.height}%` }}
                              animate={
                                reduceMotion
                                  ? { height: `${bar.height}%` }
                                  : {
                                      height: [
                                        `${bar.height}%`,
                                        `${bar.nextHeight}%`,
                                        `${bar.height}%`,
                                      ],
                                    }
                              }
                              transition={{
                                duration: 4.5,
                                delay: index * 0.15,
                                repeat: reduceMotion ? 0 : Infinity,
                                ease: "easeInOut",
                              }}
                              className={`w-full rounded-t-md ${
                                index === 5 ? "bg-primary" : "bg-primary/25"
                              }`}
                            />
                          </div>
                        ))}
                      </div>

                      <div className="mt-2 flex justify-between text-[9px] text-muted-foreground">
                        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                          (day) => (
                            <span key={day}>{day}</span>
                          ),
                        )}
                      </div>

                      <div className="mt-3 flex items-center justify-between rounded-xl bg-purple-500/10 px-3 py-2">
                        <span className="text-[10px] text-muted-foreground">
                          {isBangla ? "মোট লাভ" : "Total Profit"}
                        </span>
                        <span className="text-sm font-bold text-foreground">
                          {formatMoney(12450)}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Staff Preview */}
                  {feature.key === "staff" && (
                    <div className="mb-6 rounded-2xl border border-border bg-background p-4 shadow-sm">
                      <div className="mb-4 flex items-center gap-2">
                        <Users size={16} className="text-cyan-500" />
                        <span className="text-xs font-bold text-foreground">
                          {isBangla ? "টিম ম্যানেজমেন্ট" : "Team Management"}
                        </span>
                      </div>

                      {[
                        { name: "Rahim", role: "Cashier" },
                        { name: "Karim", role: "Inventory" },
                      ].map((person) => (
                        <div
                          key={person.name}
                          className="mb-3 flex items-center justify-between last:mb-0"
                        >
                          <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-500/10 text-[10px] font-bold text-cyan-600">
                              {person.name[0]}
                            </div>
                            <div>
                              <p className="text-[10px] font-semibold text-foreground">
                                {person.name}
                              </p>
                              <p className="text-[9px] text-muted-foreground">
                                {person.role}
                              </p>
                            </div>
                          </div>
                          <CheckCircle2 size={14} className="text-emerald-500" />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Notifications Preview */}
                  {feature.key === "notifications" && (
                    <div className="mb-6 rounded-2xl border border-border bg-background p-4 shadow-sm">
                      <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Bell size={16} className="text-pink-500" />
                          <span className="text-xs font-bold text-foreground">
                            {isBangla ? "নোটিফিকেশন" : "Notifications"}
                          </span>
                        </div>
                        <span className="h-2 w-2 rounded-full bg-pink-500" />
                      </div>

                      <motion.div
                        animate={reduceMotion ? undefined : { x: [0, 3, 0] }}
                        transition={{ duration: 2.5, repeat: Infinity }}
                        className="rounded-xl border border-pink-500/20 bg-pink-500/5 p-3"
                      >
                        <div className="flex items-start gap-2">
                          <div className="rounded-lg bg-pink-500/10 p-2">
                            <Bell size={13} className="text-pink-500" />
                          </div>
                          <div>
                            <p className="text-[10px] font-semibold text-foreground">
                              {isBangla
                                ? "বাকি পরিশোধের সময় আসছে"
                                : "Due payment coming up"}
                            </p>
                            <p className="mt-1 text-[9px] leading-5 text-muted-foreground">
                              {isBangla
                                ? "কিছু কাস্টমারের বাকি পরিশোধের তারিখ কাছাকাছি।"
                                : "Some customer due dates are approaching."}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  )}

                  {/* Card Heading */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-foreground sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight size={17} />
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
