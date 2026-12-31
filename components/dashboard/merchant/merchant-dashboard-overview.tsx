
"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/stores/auth-store";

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
    items: unknown[];
  };
  topProducts: unknown[];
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

export default function MerchantDashboardOverview() {
  const selectedStore = useAuthStore((state) => state.selectedStore);

  const storeId = selectedStore?.id ?? null;
  const storeName = selectedStore?.name ?? "";

  const [dashboardState, setDashboardState] =
    useState<DashboardState | null>(null);

  useEffect(() => {
    if (storeId === null) return;

    const controller = new AbortController();

    const fetchDashboard = async () => {
      try {
        const response = await fetch(
          `/api/stores/${storeId}/dashboard`,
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
            result.message || "Failed to load dashboard",
          );
        }

        if (!controller.signal.aborted) {
          setDashboardState({
            storeId: storeId,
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
            storeId: storeId,
            status: "error",
            data: null,
            error:
              error instanceof Error
                ? error.message
                : "Something went wrong",
          });
        }
      }
    };

    fetchDashboard();

    return () => controller.abort();
  }, [storeId]);

  if (storeId === null) {
    return (
      <div className="p-6 text-center text-muted-foreground">
        No store selected.
      </div>
    );
  }

  const isCurrentStore = dashboardState?.storeId === storeId;

  if (!isCurrentStore) {
    return (
      <div className="p-6 text-center text-muted-foreground">
        Loading dashboard...
      </div>
    );
  }

  if (dashboardState.status === "error") {
    return (
      <div className="m-6 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-500">
        {dashboardState.error}
      </div>
    );
  }

  const dashboard = dashboardState.data;

  if (!dashboard) return null;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold text-foreground">
        Dashboard data loaded successfully!
      </h1>

      <p className="mt-2 text-sm text-muted-foreground">
        Store: {storeName}
      </p>

      <p className="mt-2 text-sm text-muted-foreground">
        Today&apos;s Sales: {dashboard.today.sales}
      </p>
    </div>
  );
}
