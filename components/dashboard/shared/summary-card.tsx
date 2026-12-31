import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

type SummaryCardProps = {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  color: "green" | "blue" | "amber" | "violet";
};

const colorStyles = {
  green: {
    background: "from-emerald-500/10 via-background to-background",
    icon: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    glow: "bg-emerald-500/15",
    decoration: "border-emerald-500/10",
  },
  blue: {
    background: "from-blue-500/10 via-background to-background",
    icon: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    glow: "bg-blue-500/15",
    decoration: "border-blue-500/10",
  },
  amber: {
    background: "from-amber-500/10 via-background to-background",
    icon: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    glow: "bg-amber-500/15",
    decoration: "border-amber-500/10",
  },
  violet: {
    background: "from-violet-500/10 via-background to-background",
    icon: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    glow: "bg-violet-500/15",
    decoration: "border-violet-500/10",
  },
};

export default function SummaryCard({
  title,
  value,
  description,
  icon: Icon,
  color,
}: SummaryCardProps) {
  const styles = colorStyles[color];

  return (
    <Card
      className={`group relative isolate overflow-hidden border bg-gradient-to-br ${styles.background} ${styles.decoration} transition-all duration-500 hover:-translate-y-1 hover:shadow-lg`}
    >
      {/* Animated background glow */}
      <div
        className={`pointer-events-none absolute -right-10 -top-10 size-36 rounded-full blur-3xl ${styles.glow} animate-pulse`}
      />

      {/* Decorative circle */}
      <div
        className={`pointer-events-none absolute -right-8 -top-8 size-32 rounded-full border ${styles.decoration} transition-transform duration-700 group-hover:scale-125`}
      />

      <CardContent className="relative flex items-start justify-between gap-3 p-5">
        <div className="min-w-0 space-y-3">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>

          <p className="break-words text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {value}
          </p>

          <p className="text-xs text-muted-foreground">{description}</p>
        </div>

        <div
          className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${styles.icon} transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110`}
        >
          <Icon className="size-5" />
        </div>
      </CardContent>
    </Card>
  );
}
