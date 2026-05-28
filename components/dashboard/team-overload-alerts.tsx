"use client";

import {
  AlertTriangle,
  Clock,
  TrendingUp,
  User,
  ChevronRight,
  Flame,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { teamOverloadAlertsData } from "@/lib/dashboard-data";

const severityConfig = {
  critical: {
    bg: "bg-rose-50",
    border: "border-rose-200",
    icon: "text-rose-500",
    badge: "bg-rose-100 text-rose-700 border-rose-300",
    glow: "shadow-rose-100",
  },
  high: {
    bg: "bg-amber-50",
    border: "border-amber-200",
    icon: "text-amber-500",
    badge: "bg-amber-100 text-amber-700 border-amber-300",
    glow: "shadow-amber-100",
  },
  moderate: {
    bg: "bg-sky-50",
    border: "border-sky-200",
    icon: "text-sky-500",
    badge: "bg-sky-100 text-sky-700 border-sky-300",
    glow: "shadow-sky-100",
  },
};

export function TeamOverloadAlerts() {
  const criticalCount = teamOverloadAlertsData.filter(a => a.severity === "critical").length;
  
  return (
    <div className="rounded-lg border border-border bg-card transition-all duration-200 hover:shadow-md hover:shadow-foreground/[0.03]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-6 py-5">
        <div className="flex items-center gap-3">
          <div className={cn(
            "flex size-9 items-center justify-center rounded-lg",
            criticalCount > 0 ? "bg-rose-100" : "bg-amber-100"
          )}>
            <Flame className={cn(
              "size-4.5",
              criticalCount > 0 ? "text-rose-600" : "text-amber-600"
            )} strokeWidth={1.75} />
          </div>
          <div>
            <h3 className="text-[13px] font-semibold text-foreground">Team Overload Alerts</h3>
            <p className="text-[11px] text-muted-foreground">
              {teamOverloadAlertsData.length} employees need attention
            </p>
          </div>
        </div>
        {criticalCount > 0 && (
          <div className="flex items-center gap-2 rounded-full bg-rose-100 px-3 py-1.5 animate-pulse">
            <AlertTriangle className="size-3 text-rose-600" />
            <span className="text-[11px] font-semibold text-rose-700">
              {criticalCount} Critical
            </span>
          </div>
        )}
      </div>

      {/* Alerts List */}
      <div className="p-4 space-y-3">
        {teamOverloadAlertsData.map((alert) => {
          const config = severityConfig[alert.severity];
          return (
            <div
              key={alert.id}
              className={cn(
                "rounded-lg border p-4 transition-all hover:shadow-md",
                config.bg,
                config.border,
                config.glow
              )}
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="relative">
                  <div className="flex size-10 items-center justify-center rounded-full bg-white border border-border text-[12px] font-semibold text-foreground/70">
                    {alert.avatar}
                  </div>
                  <div className={cn(
                    "absolute -bottom-0.5 -right-0.5 size-4 rounded-full border-2 border-white flex items-center justify-center",
                    alert.severity === "critical" ? "bg-rose-500" : 
                    alert.severity === "high" ? "bg-amber-500" : "bg-sky-500"
                  )}>
                    <AlertTriangle className="size-2.5 text-white" strokeWidth={2.5} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[13px] font-semibold text-foreground">{alert.employee}</span>
                    <span className={cn(
                      "rounded-md border px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider",
                      config.badge
                    )}>
                      {alert.severity}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground mb-3">{alert.role}</p>

                  {/* Metrics */}
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-1.5">
                      <TrendingUp className="size-3 text-muted-foreground" />
                      <span className="text-[11px] text-foreground font-medium">
                        +{alert.tasksOverCapacity} tasks
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="size-3 text-muted-foreground" />
                      <span className="text-[11px] text-foreground font-medium">
                        +{alert.hoursOvertime}h overtime
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Flame className="size-3 text-muted-foreground" />
                      <span className="text-[11px] text-foreground font-medium">
                        {alert.consecutiveDays} days
                      </span>
                    </div>
                  </div>

                  {/* Risk Factors */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {alert.riskFactors.map((factor, i) => (
                      <span
                        key={i}
                        className="rounded-md bg-white/60 border border-black/5 px-2 py-0.5 text-[10px] text-foreground/70"
                      >
                        {factor}
                      </span>
                    ))}
                  </div>

                  {/* Suggested Action */}
                  <div className="flex items-center justify-between rounded-md bg-white/50 border border-black/5 px-3 py-2">
                    <span className="text-[11px] text-foreground/80">
                      <span className="font-medium">Suggested:</span> {alert.suggestedAction}
                    </span>
                    <button className="flex items-center gap-1 text-[11px] font-semibold text-primary hover:text-primary/80 transition-colors">
                      Apply <ChevronRight className="size-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="border-t border-border px-6 py-3">
        <button className="text-[11px] font-semibold text-primary hover:text-primary/80 transition-colors">
          View All Team Capacity →
        </button>
      </div>
    </div>
  );
}
