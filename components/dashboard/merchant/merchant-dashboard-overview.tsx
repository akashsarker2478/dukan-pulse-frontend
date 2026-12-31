
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Banknote,
  CalendarDays,
  ChartNoAxesCombined,
  Clock,
  Package,
  ShoppingBag,
  ShoppingCart,
  TrendingUp,
  Wallet,
} from "lucide-react";

import { useAuthStore } from "@/stores/auth-store";
import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

import SummaryCard from "@/components/dashboard/shared/summary-card";
import SalesChart from "@/components/dashboard/shared/sales-chart";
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

interface DashboardData {
  today: {
    sales: number;
    orders: number;
    profit: number;
  };
  month: {
    sales: number;
    orders: number;
    profit: number;
  };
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
  topProducts: {
    productId: string;
    name: string;
    quantity: number;
    sales: number;
  }[];
  last7Days: {
    date: string;
    sales: number;
    profit: number;
    orders: number;
  }[];
}

interface DashboardApiResponse {
  success: boolean;
  message: string;
  data: DashboardData;
}

type DashboardState = {
  storeId: string;
  status: "success" | "error";
  data: DashboardData | null;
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

export default function MerchantDashboardOverview() {
  const router = useRouter();

  const selectedStore = useAuthStore((state) => state.selectedStore);
  const language = useLanguageStore((state) => state.language);

  const t = getTranslation(language);
  const content = t.dashboard.merchantOverview;

  const locale = language === "bn" ? "bn-BD" : "en-BD";

  const storeId = selectedStore?.id ?? null;
  const storeName = selectedStore?.name ?? "";

  const [dashboardState, setDashboardState] =
    useState<DashboardState | null>(null);

  useEffect(() => {
    if (storeId === null) return;

    const activeStoreId: string = storeId;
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

  if (storeId === null) {
    return (
      <div className="flex min-h-[300px] items-center justify-center p-6">
        <div className="text-center">
          <Package className="mx-auto mb-3 size-10 text-muted-foreground" />
          <p className="font-medium text-foreground">
            {content.states.noStore}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {content.states.selectStore}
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
            <ChartNoAxesCombined className="size-4" />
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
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

          <SummaryCard
            title={content.today.profit}
            value={formatCurrency(dashboard.today.profit, locale)}
            description={content.today.profitDescription}
            icon={TrendingUp}
            color="violet"
          />
        </div>
      </section>

      {/* Due Management - Priority Section */}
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
            onClick={() => router.push("/merchant/dues")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            {content.dues.collect}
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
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

          <SummaryCard
            title={content.monthly.profit}
            value={formatCurrency(dashboard.month.profit, locale)}
            description={content.monthly.profitDescription}
            icon={TrendingUp}
            color="violet"
          />
        </div>
      </section>

      {/* Sales Analytics */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            {content.analytics.title}
          </h2>
          <p className="text-sm text-muted-foreground">
            {content.analytics.description}
          </p>
        </div>

        <SalesChart
          data={dashboard.last7Days}
          title={content.analytics.chartTitle}
          description={content.analytics.chartDescription}
          salesLabel={content.analytics.sales}
          profitLabel={content.analytics.profit}
          locale={locale}
        />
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
          productsHref="/merchant/products"
        />
      </section>

      {/* Top Selling Products */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            {content.topProducts.title}
          </h2>
          <p className="text-sm text-muted-foreground">
            {content.topProducts.description}
          </p>
        </div>

        <Card className="overflow-hidden border-border/60 bg-gradient-to-br from-card via-card to-muted/30">
          <CardHeader>
            <CardTitle className="text-base">
              {content.topProducts.cardTitle}
            </CardTitle>
            <CardDescription>
              {content.topProducts.cardDescription}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {dashboard.topProducts.length === 0 ? (
              <div className="flex min-h-[140px] flex-col items-center justify-center text-center">
                <Package className="mb-2 size-8 text-muted-foreground" />
                <p className="font-medium text-foreground">
                  {content.topProducts.emptyTitle}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {content.topProducts.emptyDescription}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {dashboard.topProducts.map((product, index) => (
                  <div
                    key={product.productId}
                    className="flex items-center gap-3 rounded-xl border border-border/50 bg-background/60 p-3 transition-colors hover:bg-muted/40"
                  >
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                      {index + 1}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {product.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatNumber(product.quantity, locale)}{" "}
                        {content.topProducts.unitsSold}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-sm font-semibold text-foreground">
                        {formatCurrency(product.sales, locale)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {content.topProducts.sales}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
