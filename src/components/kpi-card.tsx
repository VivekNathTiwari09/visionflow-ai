import type { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  label: string;
  value: string;
  delta?: number;
  hint?: string;
  icon: LucideIcon;
  accent?: "primary" | "teal" | "success" | "warning" | "destructive";
}

const accentMap = {
  primary: "bg-primary-soft text-primary",
  teal: "bg-accent-teal-soft text-accent-teal",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  destructive: "bg-destructive-soft text-destructive",
};

export function KpiCard({ label, value, delta, hint, icon: Icon, accent = "primary" }: KpiCardProps) {
  const up = (delta ?? 0) >= 0;
  return (
    <Card className="p-5 shadow-soft hover:shadow-elevated transition-all duration-200 border-border/60 group">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <p className="text-xs font-medium text-muted-foreground tracking-wide">{label}</p>
          <p className="text-2xl font-semibold tracking-tight tabular-nums">{value}</p>
        </div>
        <div className={cn("size-9 rounded-lg flex items-center justify-center shrink-0", accentMap[accent])}>
          <Icon className="size-[1.125rem]" strokeWidth={2} />
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-xs">
        {delta !== undefined ? (
          <span className={cn("inline-flex items-center gap-1 font-medium", up ? "text-success" : "text-destructive")}>
            {up ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
            {up ? "+" : ""}{delta}%
          </span>
        ) : <span />}
        {hint && <span className="text-muted-foreground">{hint}</span>}
      </div>
    </Card>
  );
}
