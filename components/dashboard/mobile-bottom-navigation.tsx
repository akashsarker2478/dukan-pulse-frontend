"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { dashboardNavigation } from "@/components/dashboard/navigation/dashboard-navigation";
import { useAuthStore } from "@/stores/auth-store";
import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

const primaryLabels = ["overview", "newSale", "products", "orders"] as const;

const adminPrimaryLabels = ["overview", "merchants", "stores"] as const;

export default function MobileBottomNavigation() {
  const pathname = usePathname();

  const user = useAuthStore((state) => state.user);
  const language = useLanguageStore((state) => state.language);

  const [isMoreOpen, setIsMoreOpen] = useState(false);

  if (!user) return null;

  const t = getTranslation(language);
  const navigation = dashboardNavigation[user.role];

  const isSuperAdmin = user.role === "SUPER_ADMIN";

  const primaryItems = navigation.filter((item) =>
    isSuperAdmin
      ? adminPrimaryLabels.includes(
          item.label as (typeof adminPrimaryLabels)[number],
        )
      : primaryLabels.includes(item.label as (typeof primaryLabels)[number]),
  );

  const moreItems = navigation.filter(
    (item) => !primaryItems.some((primary) => primary.href === item.href),
  );

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const isMoreActive = moreItems.some((item) => isActive(item.href));

  return (
    <>
      {isMoreOpen && (
        <button
          type="button"
          aria-label={language === "bn" ? "মেনু বন্ধ করুন" : "Close menu"}
          onClick={() => setIsMoreOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {isMoreOpen && (
        <div className="fixed bottom-[76px] left-3 right-3 z-50 rounded-2xl border border-border bg-card p-4 shadow-2xl lg:hidden">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground">
              {language === "bn" ? "অন্যান্য মেনু" : "More options"}
            </h3>

            <button
              type="button"
              onClick={() => setIsMoreOpen(false)}
              aria-label={language === "bn" ? "বন্ধ করুন" : "Close"}
              className="rounded-lg p-2 text-muted-foreground hover:bg-accent"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {moreItems.length > 0 ? (
            <div className="grid grid-cols-2 gap-2">
              {moreItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMoreOpen(false)}
                    className={`flex items-center gap-3 rounded-xl p-3 text-sm transition-colors ${
                      active
                        ? "bg-[#087F5B]/10 font-semibold text-[#087F5B]"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="truncate">
                      {t.dashboard.navigation[item.label]}
                    </span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className="py-4 text-center text-sm text-muted-foreground">
              {language === "bn"
                ? "অতিরিক্ত কোনো মেনু নেই"
                : "No additional menu items"}
            </p>
          )}
        </div>
      )}

      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(0,0,0,0.06)] backdrop-blur-xl lg:hidden">
        <div
          className={`grid min-h-[64px] items-center px-1 ${
            isSuperAdmin ? "grid-cols-4" : "grid-cols-5"
          }`}
        >
          {primaryItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMoreOpen(false)}
                aria-current={active ? "page" : undefined}
                className="flex min-w-0 flex-col items-center justify-center gap-1 py-2"
              >
                <Icon
                  className={`h-5 w-5 ${
                    active ? "text-[#087F5B]" : "text-muted-foreground"
                  }`}
                  strokeWidth={active ? 2.3 : 1.8}
                />

                <span
                  className={`max-w-full truncate text-[10px] ${
                    active
                      ? "font-bold text-[#087F5B]"
                      : "font-medium text-muted-foreground"
                  }`}
                >
                  {t.dashboard.navigation[item.label]}
                </span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setIsMoreOpen((previous) => !previous)}
            aria-expanded={isMoreOpen}
            className="flex min-w-0 flex-col items-center justify-center gap-1 py-2"
          >
            {isMoreOpen ? (
              <X className="h-5 w-5 text-[#087F5B]" />
            ) : (
              <Menu
                className={`h-5 w-5 ${
                  isMoreActive ? "text-[#087F5B]" : "text-muted-foreground"
                }`}
              />
            )}

            <span
              className={`text-[10px] ${
                isMoreActive || isMoreOpen
                  ? "font-bold text-[#087F5B]"
                  : "font-medium text-muted-foreground"
              }`}
            >
              {language === "bn" ? "আরও" : "More"}
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}
