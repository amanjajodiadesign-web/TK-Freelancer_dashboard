"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { kpiData } from "@/lib/dashboard-data";

export function KPICards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3 xl:grid-cols-6">
      {kpiData.map((kpi) => (
        <div
          key={kpi.label}
          className="flex h-full min-h-[132px] flex-col justify-between rounded-xl border border-border bg-card p-4 shadow-sm md:p-5"
        >
          <p className="text-xs font-medium text-muted-foreground">
            {kpi.label}
          </p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-semibold text-foreground">
              {kpi.value}
            </span>
            <span
              className={cn(
                "flex items-center gap-0.5 text-xs font-medium",
                kpi.changeType === "positive" && "text-emerald-600",
                kpi.changeType === "negative" && "text-red-500",
                kpi.changeType === "warning" && "text-amber-600"
              )}
            >
              {kpi.changeType === "positive" ? (
                <TrendingUp className="size-3" />
              ) : kpi.changeType === "negative" ? (
                <TrendingDown className="size-3" />
              ) : (
                <TrendingUp className="size-3" />
              )}
              {kpi.change}
            </span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">{kpi.subtext}</p>
        </div>
      ))}
    </div>
  );
}
