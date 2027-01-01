
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Banknote,
  CalendarDays,
  Package,
  ShoppingBag,
  ShoppingCart,
  Wallet,
  Clock,
  Receipt,
} from "lucide-react";

import { useAuthStore } from "@/stores/auth-store";
import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

import SummaryCard from "@/components/dashboard/shared/summary-card";
import LowStockAlert, {
  type LowStockItem,
} from "@/components/dashboard/shared/low-stock-alert";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface StaffDashboardData {
  today: {
    sales: number;
    orders: number;
  };
  month: {
    sales: number;
    orders: number;
  };
  myOrders: {
    id: string;
    invoiceNumber: string;
    customerName: string | null;
    totalAmount: number;
    dueAmount: number;
    createdAt: string;
  }[];
  dues: {
    totalAmount: number;
    totalOrders: number;
    soonAmount: number;
    soonOrders: number;
  };
  lowStock: {
    count: number;
    outOfStockCount: number;
    items: LowStockItem[];
  };
}

interface DashboardApiResponse {
  success: boolean;
  message: string;
  data: StaffDashboardData;
}

type DashboardState = {
  storeId: string;
  status: "success" | "error";
  data: StaffDashboardData | null;
  error: string;
};

function formatCurrency(amount: number, locale: string) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatNumber(value: number, locale: string) {
  return new Intl.NumberFormat(locale).format(value);
}

function formatDate(date: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export default function StaffDashboardOverview() {
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const language = useLanguageStore((state) => state.language);

  const t = getTranslation(language);
  const content = t.dashboard.staffOverview;

  const locale = language === "bn" ? "bn-BD" : "en-BD";

  const storeId =
    user?.role === "STAFF"
      ? (user.store?.id ?? user.storeId)
      : null;

  const storeName = user?.store?.name ?? "";

  const [dashboardState, setDashboardState] =
    useState<DashboardState | null>(null);

  useEffect(() => {
    if (!storeId) return;

    const activeStoreId = storeId;
    const controller = new AbortController();

    async function fetchDashboard() {
      try {
        const response = await fetch(
          `/api/stores/${activeStoreId}/dashboard`,
          {
            method: "GET",
            credentials: "include",
            cache: "no-store",
            signal: controller.signal,
          },
        );

        const result: DashboardApiResponse = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || content.states.unknownError,
          );
        }

        if (!controller.signal.aborted) {
          setDashboardState({
            storeId: activeStoreId,
            status: "success",
            data: result.data,
            error: "",
          });
        }
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        if (!controller.signal.aborted) {
          setDashboardState({
            storeId: activeStoreId,
            status: "error",
            data: null,
            error:
              error instanceof Error
                ? error.message
                : content.states.unknownError,
          });
        }
      }
    }

    fetchDashboard();

    return () => controller.abort();
  }, [storeId, content.states.unknownError]);

  if (!storeId) {
    return (
      <div className="flex min-h-[300px] items-center justify-center p-6">
        <div className="text-center">
          <Package className="mx-auto mb-3 size-10 text-muted-foreground" />
          <p className="font-medium text-foreground">
            {content.states.loadError}
          </p>
        </div>
      </div>
    );
  }

  if (!dashboardState || dashboardState.storeId !== storeId) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-3 size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">
            {content.states.loading}
          </p>
        </div>
      </div>
    );
  }

  if (dashboardState.status === "error") {
    return (
      <div className="m-6 rounded-xl border border-red-500/20 bg-red-500/5 p-5">
        <div className="flex items-center gap-3">
          <AlertCircle className="size-5 shrink-0 text-red-500" />
          <div>
            <p className="font-semibold text-foreground">
              {content.states.loadError}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {dashboardState.error}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!dashboardState.data) return null;

  const dashboard = dashboardState.data;

  return (
    <div className="space-y-7 p-4 sm:p-6 lg:p-7">
      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="flex items-center gap-2 text-sm font-medium text-primary">
            <ShoppingBag className="size-4" />
            {content.title}
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {content.welcome}
          </h1>

          <p className="text-sm text-muted-foreground">
            {content.storeDescription} ({storeName})
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl border border-border/60 bg-card px-3 py-2 text-sm text-muted-foreground sm:self-auto">
          <CalendarDays className="size-4" />
          <span>{content.businessOverview}</span>
        </div>
      </section>

      {/* Today's Overview */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            {content.today.title}
          </h2>
          <p className="text-sm text-muted-foreground">
            {content.today.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SummaryCard
            title={content.today.sales}
            value={formatCurrency(dashboard.today.sales, locale)}
            description={content.today.salesDescription}
            icon={ShoppingCart}
            color="green"
          />

          <SummaryCard
            title={content.today.orders}
            value={formatNumber(dashboard.today.orders, locale)}
            description={content.today.ordersDescription}
            icon={ShoppingBag}
            color="blue"
          />
        </div>
      </section>

      {/* Monthly Overview */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            {content.monthly.title}
          </h2>
          <p className="text-sm text-muted-foreground">
            {content.monthly.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SummaryCard
            title={content.monthly.sales}
            value={formatCurrency(dashboard.month.sales, locale)}
            description={content.monthly.salesDescription}
            icon={Banknote}
            color="green"
          />

          <SummaryCard
            title={content.monthly.orders}
            value={formatNumber(dashboard.month.orders, locale)}
            description={content.monthly.ordersDescription}
            icon={ShoppingBag}
            color="blue"
          />
        </div>
      </section>

      {/* My Recent Orders */}
      <section className="space-y-4">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <Receipt className="size-5 text-primary" />
            {content.myOrders.title}
          </h2>
          <p className="text-sm text-muted-foreground">
            {content.myOrders.description}
          </p>
        </div>

        <Card className="overflow-hidden border-border/60">
          <CardHeader>
            <CardTitle className="text-base">
              {content.myOrders.title}
            </CardTitle>
            <CardDescription>
              {content.myOrders.description}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {dashboard.myOrders.length === 0 ? (
              <div className="flex min-h-[150px] flex-col items-center justify-center text-center">
                <ShoppingBag className="mb-3 size-9 text-muted-foreground" />
                <p className="font-medium text-foreground">
                  {content.myOrders.emptyTitle}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {content.myOrders.emptyDescription}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {dashboard.myOrders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-xl border border-border/60 bg-background/60 p-3 transition-colors hover:bg-muted/30 sm:p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {order.invoiceNumber}
                        </p>
                        <p className="mt-1 truncate text-xs text-muted-foreground">
                          {order.customerName || "—"}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="text-sm font-semibold text-foreground">
                          {formatCurrency(order.totalAmount, locale)}
                        </p>
                        {Number(order.dueAmount) > 0 && (
                          <p className="mt-1 text-xs text-amber-600">
                            {content.myOrders.due}:{" "}
                            {formatCurrency(Number(order.dueAmount), locale)}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-2 border-t border-border/50 pt-3 text-xs text-muted-foreground">
                      <CalendarDays className="size-3.5" />
                      {formatDate(order.createdAt, locale)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      {/* Store Due Overview */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <Wallet className="size-5 text-amber-500" />
              {content.dues.title}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {content.dues.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() => router.push("/staff/dues")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            {content.dues.title}
            <ArrowRight className="size-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <SummaryCard
            title={content.dues.total}
            value={formatCurrency(dashboard.dues.totalAmount, locale)}
            description={`${formatNumber(dashboard.dues.totalOrders, locale)} ${content.dues.orders}`}
            icon={Wallet}
            color="amber"
          />

          <SummaryCard
            title={content.dues.orderCount}
            value={formatNumber(dashboard.dues.totalOrders, locale)}
            description={content.dues.orderCountDescription}
            icon={ShoppingBag}
            color="blue"
          />

          <SummaryCard
            title={content.dues.upcoming}
            value={formatCurrency(dashboard.dues.soonAmount, locale)}
            description={`${formatNumber(dashboard.dues.soonOrders, locale)} ${content.dues.upcomingDescription}`}
            icon={Clock}
            color="violet"
          />
        </div>
      </section>

      {/* Low Stock Alerts */}
      <section>
        <LowStockAlert
          items={dashboard.lowStock.items}
          count={dashboard.lowStock.count}
          outOfStockCount={dashboard.lowStock.outOfStockCount}
          title={content.lowStock.title}
          description={content.lowStock.description}
          viewAllLabel={content.lowStock.viewAll}
          emptyTitle={content.lowStock.emptyTitle}
          emptyDescription={content.lowStock.emptyDescription}
          productsHref="/staff/products"
        />
      </section>
    </div>
  );
}
