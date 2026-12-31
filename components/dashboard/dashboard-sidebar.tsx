
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

import { dashboardNavigation } from "@/components/dashboard/navigation/dashboard-navigation";
import { useAuthStore } from "@/stores/auth-store";
import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

const dashboardRoutes = {
  MERCHANT: "/merchant",
  STAFF: "/staff",
  SUPER_ADMIN: "/super-admin",
} as const;

export default function DashboardSidebar() {
  const pathname = usePathname();

  const user = useAuthStore((state) => state.user);
  const language = useLanguageStore((state) => state.language);

  const t = getTranslation(language);

  if (!user) return null;

  const navigation = dashboardNavigation[user.role];
  const dashboardHome = dashboardRoutes[user.role];

  return (
    <aside className="sticky top-0 flex h-screen w-[260px] shrink-0 flex-col border-r border-border bg-card">
      {/* Brand */}
      <div className="flex h-[76px] items-center border-b border-border px-6">
        <Link
          href={dashboardHome}
          className="group flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#087F5B]/10 to-[#293F91]/10 transition-transform group-hover:scale-105">
            <Image
              src="/logos/DokanPulseLogo.png"
              alt="DokanPulse"
              width={38}
              height={38}
              priority
              className="h-9 w-9 object-contain"
            />
          </div>

          <div>
            <h2 className="text-lg font-bold tracking-tight text-foreground">
              DokanPulse
            </h2>

            <p className="text-[10px] font-medium tracking-[0.15em] text-muted-foreground">
              SMART RETAIL MANAGEMENT
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-6">
        {navigation.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== dashboardHome &&
              pathname.startsWith(`${item.href}/`));

          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`group relative flex items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-medium transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-[#087F5B] to-[#293F91] text-white shadow-md shadow-[#087F5B]/15"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              <Icon
                className={`h-[19px] w-[19px] shrink-0 transition-transform duration-200 ${
                  isActive
                    ? "text-white"
                    : "group-hover:scale-110"
                }`}
                strokeWidth={1.8}
              />

              <span className="flex-1">
                {t.dashboard.navigation[item.label]}
              </span>

              {isActive && (
                <ChevronRight
                  className="h-4 w-4 text-white/80"
                  strokeWidth={2}
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-border p-5">
        <div className="rounded-xl bg-gradient-to-br from-[#087F5B]/5 to-[#293F91]/5 p-3">
          <p className="text-xs font-semibold text-foreground">
            DokanPulse
          </p>

          <p className="mt-1 text-[11px] text-muted-foreground">
            Smart Retail Management
          </p>
        </div>

        <p className="mt-4 text-center text-[10px] text-muted-foreground">
          © {new Date().getFullYear()} DokanPulse
        </p>
      </div>
    </aside>
  );
}
