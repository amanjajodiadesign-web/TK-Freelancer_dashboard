"use client";

import { Activity, TrendingUp, TrendingDown, Minus, Users, AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { teamHealthData } from "@/lib/dashboard-data";

const trendIcons = {
  up: TrendingUp,
  down: TrendingDown,
  stable: Minus,
};

const trendColors = {
  up: "text-emerald-500",
  down: "text-rose-500",
  stable: "text-slate-400",
};

export function TeamHealthIndicators() {
  const score = teamHealthData.overallScore;
  const scoreColor = score >= 80 ? "text-emerald-600" : score >= 60 ? "text-amber-600" : "text-rose-600";
  const scoreRing = score >= 80 ? "stroke-emerald-500" : score >= 60 ? "stroke-amber-500" : "stroke-rose-500";

  return (
    <div className="rounded-lg border border-border bg-card transition-all duration-200 hover:shadow-md hover:shadow-foreground/[0.03]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-lg bg-emerald-100">
            <Activity className="size-4.5 text-emerald-600" strokeWidth={1.75} />
          </div>
          <div>
            <h3 className="text-[13px] font-semibold text-foreground">Team Health</h3>
            <p className="text-[11px] text-muted-foreground">
              Organization wellness metrics
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-emerald-600 font-medium">
            {teamHealthData.trend} vs last month
          </span>
        </div>
      </div>

      {/* Score Overview */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-8">
          {/* Circular Score */}
          <div className="relative">
            <svg className="size-24 -rotate-90" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="3"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                className={scoreRing}
                strokeWidth="3"
                strokeDasharray={`${score}, 100`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={cn("text-2xl font-bold tabular-nums", scoreColor)}>
                {score}
              </span>
              <span className="text-[9px] uppercase tracking-wider text-muted-foreground">
                Health
              </span>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="flex-1 grid grid-cols-2 gap-3">
            {teamHealthData.metrics.map((metric) => (
              <div key={metric.name} className="rounded-md bg-muted/30 p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-muted-foreground">{metric.name}</span>
                  <span className={cn(
                    "text-[10px] font-medium",
                    metric.trend.startsWith("+") ? "text-emerald-600" : "text-rose-600"
                  )}>
                    {metric.trend}
                  </span>
                </div>
                <div className="flex items-end gap-2">
                  <span className="text-[18px] font-bold tabular-nums text-foreground">
                    {metric.score}
                  </span>
                  <span className="text-[10px] text-muted-foreground mb-0.5">
                    / {metric.benchmark} benchmark
                  </span>
                </div>
                <div className="mt-2 h-1 rounded-full bg-muted overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all",
                      metric.score >= metric.benchmark ? "bg-emerald-500" : "bg-amber-500"
                    )}
                    style={{ width: `${Math.min(100, (metric.score / 100) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Department Breakdown */}
      <div className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            By Department
          </span>
        </div>
        <div className="space-y-2">
          {teamHealthData.departments.map((dept) => {
            const TrendIcon = trendIcons[dept.trend];
            return (
              <div
                key={dept.name}
                className="flex items-center gap-4 rounded-md p-2.5 transition-colors hover:bg-muted/30"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[12px] font-medium text-foreground">{dept.name}</span>
                    <div className="flex items-center gap-2">
                      <TrendIcon className={cn("size-3", trendColors[dept.trend])} />
                      <span className={cn(
                        "text-[14px] font-semibold tabular-nums",
                        dept.score >= 80 ? "text-emerald-600" : 
                        dept.score >= 70 ? "text-amber-600" : "text-rose-600"
                      )}>
                        {dept.score}
                      </span>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all",
                        dept.score >= 80 ? "bg-emerald-500" : 
                        dept.score >= 70 ? "bg-amber-500" : "bg-rose-500"
                      )}
                      style={{ width: `${dept.score}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                  <Users className="size-3" />
                  {dept.size}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Alerts */}
      <div className="border-t border-border p-4">
        <div className="space-y-2">
          {teamHealthData.alerts.map((alert, i) => (
            <div
              key={i}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-[11px]",
                alert.type === "warning" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"
              )}
            >
              {alert.type === "warning" ? (
                <AlertCircle className="size-3.5" />
              ) : (
                <CheckCircle2 className="size-3.5" />
              )}
              {alert.message}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
