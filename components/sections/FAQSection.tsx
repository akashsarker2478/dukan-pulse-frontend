
"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  CircleHelp,
  MessageCircle,
  Search,
  ShieldCheck,
  Store,
  Wallet,
  Users,
  Package,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

const categoryIcons = {
  all: CircleHelp,
  general: Store,
  account: Users,
  management: Package,
  due: Wallet,
};

export default function FAQSection() {
  const { language } = useLanguageStore();
  const t = getTranslation(language).faqSection;
  const shouldReduceMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState("all");
  const [activeQuestion, setActiveQuestion] = useState<number | null>(0);

  const categories = [
    { id: "all", label: t.categories.all },
    { id: "general", label: t.categories.general },
    { id: "account", label: t.categories.account },
    { id: "management", label: t.categories.management },
    { id: "due", label: t.categories.due },
  ];

  const filteredItems = useMemo(() => {
    return t.items
      .map((item, index) => ({ ...item, originalIndex: index }))
      .filter(
        (item) =>
          activeCategory === "all" || item.category === activeCategory
      );
  }, [t.items, activeCategory]);

  const toggleQuestion = (index: number) => {
    setActiveQuestion((current) => (current === index ? null : index));
  };

  const contactHref = "mailto:hello@dokanpulse.com";

  return (
    <section
      id="faq"
      className="relative isolate scroll-mt-24 overflow-hidden bg-muted/30 pt-4 pb-12 sm:pt-6 sm:pb-16 lg:pt-8 lg:pb-20"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"
      />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-16"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-semibold text-primary">
            <CircleHelp className="h-4 w-4" />
            {t.badge}
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            {t.title}
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
            {t.description}
          </p>
        </motion.div>

        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Left information panel */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:sticky lg:top-28"
          >
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />

              <div className="relative">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <MessageCircle className="h-7 w-7" />
                </div>

                <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                  {t.bottomTitle}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {t.bottomDescription}
                </p>

                <a
                  href={contactHref}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/25"
                >
                  {t.contactButton}
                  <ArrowRight className="h-4 w-4" />
                </a>

                <div className="mt-8 border-t border-border pt-6">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

                    <p className="text-xs leading-6 text-muted-foreground">
                      {language === "bn"
                        ? "আপনার দোকানের তথ্য ও অ্যাক্সেস নিয়ন্ত্রণের জন্য রয়েছে Role-Based Permission ব্যবস্থা।"
                        : "Role-based permissions help control access to your store information and operations."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right FAQ panel */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="min-w-0"
          >
            {/* Category filters */}
            <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => {
                const Icon =
                  categoryIcons[
                    category.id as keyof typeof categoryIcons
                  ];

                const isActive = activeCategory === category.id;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => {
                      setActiveCategory(category.id);
                      setActiveQuestion(null);
                    }}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                      isActive
                        ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/15"
                        : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {category.label}
                  </button>
                );
              })}
            </div>

            {/* Accordion */}
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => {
                  const isOpen =
                    activeQuestion === item.originalIndex;

                  return (
                    <motion.div
                      key={item.originalIndex}
                      layout={!shouldReduceMotion}
                      initial={
                        shouldReduceMotion
                          ? false
                          : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        shouldReduceMotion
                          ? undefined
                          : { opacity: 0, y: -8 }
                      }
                      transition={{ duration: 0.25 }}
                      className={`overflow-hidden rounded-2xl border bg-card transition-colors duration-300 ${
                        isOpen
                          ? "border-primary/30 shadow-md shadow-primary/5"
                          : "border-border hover:border-primary/20"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          toggleQuestion(item.originalIndex)
                        }
                        aria-expanded={isOpen}
                        className="flex w-full items-center gap-3 p-4 text-left sm:gap-4 sm:p-5"
                      >
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors ${
                            isOpen
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {String(
                            filteredItems.indexOf(item) + 1
                          ).padStart(2, "0")}
                        </span>

                        <span className="flex-1 text-sm font-semibold leading-6 text-foreground sm:text-base">
                          {item.question}
                        </span>

                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                            isOpen
                              ? "rotate-180 bg-primary/10 text-primary"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={
                              shouldReduceMotion
                                ? false
                                : { height: 0, opacity: 0 }
                            }
                            animate={{ height: "auto", opacity: 1 }}
                            exit={
                              shouldReduceMotion
                                ? undefined
                                : { height: 0, opacity: 0 }
                            }
                            transition={{
                              duration: shouldReduceMotion ? 0 : 0.3,
                              ease: "easeInOut",
                            }}
                            className="overflow-hidden"
                          >
                            <div className="px-4 pb-5 pl-15 sm:px-5 sm:pl-17">
                              <div className="mb-3 h-px bg-border" />

                              <p className="text-sm leading-7 text-muted-foreground">
                                {item.answer}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {filteredItems.length === 0 && (
              <div className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
                {language === "bn"
                  ? "এই ক্যাটাগরিতে কোনো প্রশ্ন পাওয়া যায়নি।"
                  : "No questions found in this category."}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
