"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Bell, ChevronDown, LogOut, Settings, UserRound } from "lucide-react";

import { useAuthStore } from "@/stores/auth-store";
import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

import ThemeSwitcher from "@/components/shared/theme-switcher";
import LanguageSwitcher from "@/components/shared/language-switcher";

export default function DashboardHeader() {
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const selectedStore = useAuthStore((state) => state.selectedStore);
  const setSelectedStore = useAuthStore((state) => state.setSelectedStore);
  const clearUser = useAuthStore((state) => state.clearUser);

  const language = useLanguageStore((state) => state.language);
  const t = getTranslation(language);

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  if (!user) return null;

  const activeStores =
    user.role === "MERCHANT"
      ? (user.ownedStores ?? []).filter((store) => store.status === "ACTIVE")
      : [];

  const currentStore = user.role === "STAFF" ? user.store : selectedStore;

  const showStoreSelector = user.role === "MERCHANT" && activeStores.length > 1;

  const roleLabel = {
    MERCHANT: t.dashboard.header.merchantRole,
    STAFF: t.dashboard.header.staffRole,
    SUPER_ADMIN: t.dashboard.header.adminRole,
  }[user.role];

  const settingsRoute = {
    MERCHANT: "/merchant/settings",
    STAFF: null,
    SUPER_ADMIN: "/super-admin/settings",
  }[user.role];

  async function handleLogout() {
    try {
      setIsLoggingOut(true);
      setLogoutError("");

      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      clearUser();
      router.replace("/login");
      router.refresh();
    } catch {
      setLogoutError(
        language === "bn"
          ? "লগআউট করা যায়নি। আবার চেষ্টা করুন।"
          : "Unable to logout. Please try again.",
      );
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <header className="sticky top-0 z-30 flex min-h-[76px] items-center justify-between gap-4 border-b border-border bg-background/95 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      {/* Left Section */}
      <div className="min-w-0">
        <p className="text-xs font-medium text-muted-foreground">
          {t.dashboard.header.welcomeBack},
        </p>

        <h1 className="truncate text-lg font-bold tracking-tight text-foreground sm:text-xl">
          {user.name}
        </h1>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {/* Store Selector */}
        {user.role !== "SUPER_ADMIN" && (
          <div className="hidden sm:block">
            {showStoreSelector ? (
              <div className="relative">
                <select
                  value={selectedStore?.id ?? ""}
                  onChange={(event) => {
                    const store = activeStores.find(
                      (item) => item.id === event.target.value,
                    );

                    if (store) {
                      setSelectedStore(store);
                    }
                  }}
                  aria-label={t.dashboard.header.switchStore}
                  className="h-10 max-w-[190px] appearance-none rounded-xl border border-border bg-card py-2 pl-3 pr-9 text-sm font-medium text-foreground outline-none transition-colors hover:border-[#087F5B]/50 focus:border-[#087F5B]"
                >
                  {activeStores.map((store) => (
                    <option key={store.id} value={store.id}>
                      {store.name}
                    </option>
                  ))}
                </select>

                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              </div>
            ) : (
              <div className="flex h-10 max-w-[190px] items-center gap-2 rounded-xl border border-border bg-card px-3">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#087F5B]" />
                <span className="truncate text-sm font-medium text-foreground">
                  {currentStore?.name ?? t.dashboard.common.noStore}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Notifications */}
        <div
          className="relative flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-accent"
          aria-label={t.dashboard.header.notifications}
          title={t.dashboard.header.notifications}
        >
          <Bell className="h-[19px] w-[19px]" strokeWidth={1.8} />
        </div>

        {/* Theme Switcher */}
        <ThemeSwitcher />

        {/* Language Switcher */}
        <LanguageSwitcher />

        {/* Profile Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsProfileOpen((previous) => !previous)}
            aria-expanded={isProfileOpen}
            aria-label={t.dashboard.header.profile}
            className="flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-2 transition-colors hover:bg-accent sm:px-3"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#087F5B] to-[#293F91] text-sm font-bold text-white">
              {user.name.trim().charAt(0).toUpperCase() || "U"}
            </div>

            <div className="hidden text-left sm:block">
              <p className="max-w-[110px] truncate text-xs font-semibold text-foreground">
                {user.name}
              </p>
              <p className="text-[10px] text-muted-foreground">{roleLabel}</p>
            </div>

            <ChevronDown className="hidden h-4 w-4 text-muted-foreground sm:block" />
          </button>

          {isProfileOpen && (
            <>
              <button
                type="button"
                aria-label="Close profile menu"
                className="fixed inset-0 z-40 cursor-default"
                onClick={() => setIsProfileOpen(false)}
              />

              <div className="absolute right-0 top-14 z-50 w-64 overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-xl">
                <div className="border-b border-border px-3 py-3">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {user.name}
                  </p>
                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                  <p className="mt-2 text-[11px] font-medium text-[#087F5B]">
                    {roleLabel}
                  </p>
                </div>

                {settingsRoute && (
                  <Link
                    href={settingsRoute}
                    onClick={() => setIsProfileOpen(false)}
                    className="mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    <Settings className="h-4 w-4" />
                    {t.dashboard.header.accountSettings}
                  </Link>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-500 transition-colors hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <LogOut className="h-4 w-4" />
                  {isLoggingOut
                    ? t.dashboard.common.loading
                    : t.dashboard.header.logout}
                </button>

                {logoutError && (
                  <p className="px-3 pb-2 pt-1 text-xs text-red-500">
                    {logoutError}
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
