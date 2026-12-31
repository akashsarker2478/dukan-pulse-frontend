"use client";

import { useRouter } from "next/navigation";
import { AlertCircle, AlertTriangle, ArrowRight, Package } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export interface LowStockItem {
  id: string;
  name: string;
  sku: string;
  stock: number;
  lowStockThreshold: number;
}

interface LowStockAlertProps {
  items: LowStockItem[];
  count: number;
  outOfStockCount: number;
  title: string;
  description: string;
  viewAllLabel: string;
  emptyTitle: string;
  emptyDescription: string;
  productsHref?: string;
}

export default function LowStockAlert({
  items,
  count,
  outOfStockCount,
  title,
  description,
  viewAllLabel,
  emptyTitle,
  emptyDescription,
  productsHref = "/merchant/products",
}: LowStockAlertProps) {
  const router = useRouter();

  const hasLowStock = items.length > 0;

  return (
    <Card className="group relative isolate overflow-hidden border-border/60 bg-gradient-to-br from-card via-card to-amber-500/[0.03] shadow-sm transition-all duration-300 hover:shadow-md">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-amber-500/10 blur-3xl transition-transform duration-700 group-hover:scale-125" />

      <CardHeader className="relative flex flex-row items-start justify-between gap-3 space-y-0">
        <div className="space-y-1.5">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <AlertTriangle className="size-5 text-amber-500" />
            {title}
          </CardTitle>

          <CardDescription>{description}</CardDescription>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {outOfStockCount > 0 && (
            <span className="rounded-full bg-red-500/10 px-2.5 py-1 text-xs font-semibold text-red-600 dark:text-red-400">
              {outOfStockCount} Out
            </span>
          )}

          <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-400">
            {count} Low
          </span>
        </div>
      </CardHeader>

      <CardContent className="relative space-y-3">
        {!hasLowStock ? (
          <div className="flex min-h-[180px] flex-col items-center justify-center gap-3 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-emerald-500/10">
              <Package className="size-7 text-emerald-600 dark:text-emerald-400" />
            </div>

            <div className="space-y-1">
              <p className="font-semibold text-foreground">{emptyTitle}</p>

              <p className="max-w-xs text-sm text-muted-foreground">
                {emptyDescription}
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="space-y-2">
              {items.map((item) => {
                const isOutOfStock = item.stock <= 0;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => router.push(`${productsHref}/${item.id}`)}
                    className="group/item flex w-full items-center gap-3 rounded-xl border border-border/50 bg-background/60 p-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/30 hover:bg-amber-500/[0.04] hover:shadow-sm"
                  >
                    <div
                      className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                        isOutOfStock
                          ? "bg-red-500/10 text-red-600 dark:text-red-400"
                          : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                      }`}
                    >
                      {isOutOfStock ? (
                        <AlertCircle className="size-5" />
                      ) : (
                        <AlertTriangle className="size-5" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {item.name}
                      </p>

                      <p className="truncate text-xs text-muted-foreground">
                        SKU: {item.sku}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <p
                        className={`text-lg font-bold tabular-nums ${
                          isOutOfStock
                            ? "text-red-600 dark:text-red-400"
                            : "text-amber-600 dark:text-amber-400"
                        }`}
                      >
                        {item.stock}
                      </p>

                      <p className="text-[10px] text-muted-foreground">
                        {isOutOfStock
                          ? "Out of stock"
                          : `Threshold: ${item.lowStockThreshold}`}
                      </p>
                    </div>

                    <ArrowRight className="size-4 shrink-0 text-muted-foreground opacity-0 transition-all group-hover/item:translate-x-1 group-hover/item:opacity-100" />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => router.push(productsHref)}
              className="flex w-full items-center justify-between rounded-xl border border-border/50 px-3 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/30 hover:bg-primary/5"
            >
              {viewAllLabel}

              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
          </>
        )}
      </CardContent>
    </Card>
  );
}
