
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  RefreshCw,
  Store,
  Users,
  UserCheck,
  UserX,
  ClipboardCheck,
  AlertCircle,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import SummaryCard from "@/components/dashboard/shared/summary-card";

import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

import type {
  AdminStats,
  AdminStatsApiResponse,
} from "@/types/admin";

export default function SuperAdminDashboardOverview() {
  const language = useLanguageStore((state) => state.language);
  const t = getTranslation(language).dashboard.adminOverview;

  const [stats, setStats] = useState<AdminStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchStats = async () => {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch("/api/admin/stats", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        const result: AdminStatsApiResponse = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || t.error);
        }

        if (isMounted) {
          setStats(result.data);
        }
      } catch {
        if (isMounted) {
          setError(t.error);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchStats();

    return () => {
      isMounted = false;
    };
  }, [retryCount, t.error]);

  const merchantCards = [
    {
      title: t.merchants.total,
      value: stats?.merchants.total ?? 0,
      description: t.merchants.totalDescription,
      icon: Users,
      color: "blue" as const,
    },
    {
      title: t.merchants.pending,
      value: stats?.merchants.pending ?? 0,
      description: t.merchants.pendingDescription,
      icon: Clock,
      color: "amber" as const,
    },
    {
      title: t.merchants.active,
      value: stats?.merchants.active ?? 0,
      description: t.merchants.activeDescription,
      icon: UserCheck,
      color: "green" as const,
    },
    {
      title: t.merchants.blocked,
      value: stats?.merchants.blocked ?? 0,
      description: t.merchants.blockedDescription,
      icon: UserX,
      color: "violet" as const,
    },
  ];

  const storeCards = [
    {
      title: t.stores.total,
      value: stats?.stores.total ?? 0,
      description: t.stores.totalDescription,
      icon: Store,
      color: "blue" as const,
    },
    {
      title: t.stores.pending,
      value: stats?.stores.pending ?? 0,
      description: t.stores.pendingDescription,
      icon: ClipboardCheck,
      color: "amber" as const,
    },
  ];

  const quickActions = [
    {
      title: t.quickActions.merchants,
      description: t.quickActions.merchantsDescription,
      href: "/super-admin/merchants",
      icon: Users,
    },
    {
      title: t.quickActions.stores,
      description: t.quickActions.storesDescription,
      href: "/super-admin/stores",
      icon: Store,
    },
  ];

  return (
    <section className="mx-auto w-full max-w-7xl space-y-8 px-4 py-6 sm:px-6 sm:py-8 xl:px-8">
      {/* Dashboard Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t.title}
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          {t.welcome}
        </p>
      </div>

      {/* Error State */}
      {error && (
        <div className="flex flex-col gap-3 rounded-xl border border-destructive/20 bg-destructive/5 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <AlertCircle className="size-5 shrink-0 text-destructive" />

            <p className="text-sm text-destructive">
              {error}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setRetryCount((prev) => prev + 1)}
            disabled={isLoading}
            className="inline-flex items-center gap-2 self-start rounded-lg border px-3 py-2 text-sm font-medium transition-colors hover:bg-accent disabled:opacity-50 sm:self-auto"
          >
            <RefreshCw className="size-4" />
            {t.retry}
          </button>
        </div>
      )}

      {/* Merchant Overview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">
            {t.merchants.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {merchantCards.map((card) => (
            <SummaryCard
              key={card.title}
              title={card.title}
              value={
                isLoading
                  ? "..."
                  : String(card.value)
              }
              description={card.description}
              icon={card.icon}
              color={card.color}
            />
          ))}
        </div>
      </div>

      {/* Store Overview */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">
          {t.stores.title}
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {storeCards.map((card) => (
            <SummaryCard
              key={card.title}
              title={card.title}
              value={
                isLoading
                  ? "..."
                  : String(card.value)
              }
              description={card.description}
              icon={card.icon}
              color={card.color}
            />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">
          {t.quickActions.title}
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.href}
                href={action.href}
                className="group block"
              >
                <Card className="h-full border-border/70 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                  <CardContent className="flex items-center justify-between gap-4 p-5">
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                        <Icon className="size-6" />
                      </div>

                      <div className="min-w-0 space-y-1">
                        <h3 className="font-semibold text-foreground">
                          {action.title}
                        </h3>

                        <p className="text-sm text-muted-foreground">
                          {action.description}
                        </p>
                      </div>
                    </div>

                    <ArrowRight className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
