
"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

interface SalesChartData {
  date: string;
  sales: number;
  profit: number;
  orders: number;
}

interface SalesChartProps {
  data: SalesChartData[];
  title: string;
  description: string;
  salesLabel: string;
  profitLabel: string;
  locale?: string;
}

export default function SalesChart({
  data,
  title,
  description,
  salesLabel,
  profitLabel,
  locale = "en-BD",
}: SalesChartProps) {
  const chartConfig = {
    sales: {
      label: salesLabel,
      color: "var(--chart-1)",
    },
    profit: {
      label: profitLabel,
      color: "var(--chart-2)",
    },
  } satisfies ChartConfig;

  const formatDate = (value: string) => {
    const date = new Date(`${value}T00:00:00`);

    return new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "short",
    }).format(date);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: "BDT",
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <Card className="group relative overflow-hidden border-border/60 bg-gradient-to-br from-card via-card to-muted/30 shadow-sm transition-all duration-300 hover:shadow-md">
      <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-primary/5 blur-3xl transition-transform duration-700 group-hover:scale-125" />

      <CardHeader className="relative">
        <CardTitle className="text-base font-semibold">
          {title}
        </CardTitle>

        <CardDescription>
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="relative">
        {data.length === 0 ? (
          <div className="flex h-[280px] items-center justify-center text-sm text-muted-foreground">
            No chart data available.
          </div>
        ) : (
          <ChartContainer
            config={chartConfig}
            className="h-[280px] w-full"
          >
            <AreaChart
              accessibilityLayer
              data={data}
              margin={{
                left: 8,
                right: 8,
                top: 12,
                bottom: 0,
              }}
            >
              <defs>
                <linearGradient
                  id="salesGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="var(--color-sales)"
                    stopOpacity={0.35}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-sales)"
                    stopOpacity={0}
                  />
                </linearGradient>

                <linearGradient
                  id="profitGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="var(--color-profit)"
                    stopOpacity={0.25}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-profit)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                vertical={false}
                strokeDasharray="4 4"
                className="stroke-border"
              />

              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                minTickGap={24}
                tickFormatter={formatDate}
                tick={{ fontSize: 11 }}
                className="fill-muted-foreground"
              />

              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    indicator="dot"
                    formatter={(value, name) => (
                      <div className="flex min-w-[120px] items-center justify-between gap-4">
                        <span className="text-muted-foreground">
                          {name}
                        </span>
                        <span className="font-mono font-semibold">
                          {formatCurrency(Number(value))}
                        </span>
                      </div>
                    )}
                  />
                }
              />

              <Area
                type="monotone"
                dataKey="sales"
                stroke="var(--color-sales)"
                strokeWidth={2.5}
                fill="url(#salesGradient)"
                fillOpacity={1}
                activeDot={{
                  r: 5,
                  strokeWidth: 2,
                }}
              />

              <Area
                type="monotone"
                dataKey="profit"
                stroke="var(--color-profit)"
                strokeWidth={2.5}
                fill="url(#profitGradient)"
                fillOpacity={1}
                activeDot={{
                  r: 5,
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
}
