"use client";

import {
  Shield,
  AlertTriangle,
  AlertCircle,
  CheckCircle,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { projectRiskData } from "@/lib/dashboard-data";

const riskLevelConfig = {
  critical: {
    bg: "bg-rose-50",
    border: "border-rose-200",
    badge: "bg-rose-500 text-white",
    glow: "shadow-rose-100",
  },
  high: {
    bg: "bg-amber-50",
    border: "border-amber-200",
    badge: "bg-amber-500 text-white",
    glow: "shadow-amber-100",
  },
  moderate: {
    bg: "bg-sky-50",
    border: "border-sky-200",
    badge: "bg-sky-500 text-white",
    glow: "shadow-sky-100",
  },
  low: {
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    badge: "bg-emerald-500 text-white",
    glow: "shadow-emerald-100",
  },
};

const factorStatusConfig = {
  critical: { icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-100" },
  warning: { icon: AlertCircle, color: "text-amber-500", bg: "bg-amber-100" },
  ok: { icon: CheckCircle, color: "text-emerald-500", bg: "bg-emerald-100" },
};

export function ProjectRiskStatus() {
  const criticalCount = projectRiskData.filter(p => p.riskLevel === "critical").length;
  const highCount = projectRiskData.filter(p => p.riskLevel === "high").length;

  return (
    <div className="rounded-lg border border-border bg-card transition-all duration-200 hover:shadow-md hover:shadow-foreground/[0.03]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-6 py-5">
        <div className="flex items-center gap-3">
          <div className={cn(
            "flex size-9 items-center justify-center rounded-lg",
            criticalCount > 0 ? "bg-rose-100" : "bg-amber-100"
          )}>
            <Shield className={cn(
              "size-4.5",
              criticalCount > 0 ? "text-rose-600" : "text-amber-600"
            )} strokeWidth={1.75} />
          </div>
          <div>
            <h3 className="text-[13px] font-semibold text-foreground">Project Risk Status</h3>
            <p className="text-[11px] text-muted-foreground">
              Real-time risk assessment
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {criticalCount > 0 && (
            <span className="rounded-full bg-rose-100 px-2.5 py-1 text-[10px] font-semibold text-rose-700">
              {criticalCount} Critical
            </span>
          )}
          {highCount > 0 && (
            <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-semibold text-amber-700">
              {highCount} High
            </span>
          )}
        </div>
      </div>

      {/* Risk Cards */}
      <div className="p-4 space-y-4">
        {projectRiskData.map((project) => {
          const config = riskLevelConfig[project.riskLevel];
          return (
            <div
              key={project.id}
              className={cn(
                "rounded-lg border p-4 transition-all hover:shadow-md",
                config.bg,
                config.border,
                config.glow
              )}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-[14px] font-semibold text-foreground">
                    {project.project}
                  </span>
                  <span className={cn(
                    "rounded-md px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider",
                    config.badge
                  )}>
                    {project.riskLevel}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-[20px] font-bold tabular-nums text-foreground">
                      {project.riskScore}
                    </span>
                    <span className="text-[10px] text-muted-foreground">/100</span>
                  </div>
                </div>
              </div>

              {/* Risk Factors */}
              <div className="grid grid-cols-4 gap-2 mb-4">
                {project.factors.map((factor) => {
                  const statusConfig = factorStatusConfig[factor.status];
                  const StatusIcon = statusConfig.icon;
                  return (
                    <div
                      key={factor.name}
                      className="rounded-md bg-white/60 border border-black/5 p-2.5"
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <div className={cn("rounded-full p-0.5", statusConfig.bg)}>
                          <StatusIcon className={cn("size-2.5", statusConfig.color)} />
                        </div>
                        <span className="text-[10px] font-medium text-foreground">
                          {factor.name}
                        </span>
                      </div>
                      <span className="text-[10px] text-muted-foreground">
                        {factor.detail}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Metrics Row */}
              <div className="flex items-center gap-4 mb-3">
                <div className="flex items-center gap-1.5 rounded-md bg-white/50 px-2 py-1">
                  <AlertTriangle className="size-3 text-rose-500" />
                  <span className="text-[10px] text-foreground">
                    <span className="font-semibold">{project.blockers}</span> Blockers
                  </span>
                </div>
                <div className="flex items-center gap-1.5 rounded-md bg-white/50 px-2 py-1">
                  <AlertCircle className="size-3 text-amber-500" />
                  <span className="text-[10px] text-foreground">
                    <span className="font-semibold">{project.openIssues}</span> Open Issues
                  </span>
                </div>
              </div>

              {/* Mitigation */}
              <div className="rounded-md bg-white/50 border border-black/5 p-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Recommended Mitigation
                </span>
                <p className="mt-1 text-[11px] text-foreground leading-relaxed">
                  {project.mitigation}
                </p>
              </div>

              {/* Actions */}
              <div className="mt-3 flex items-center justify-between">
                <button className="flex items-center gap-1 text-[11px] font-semibold text-primary hover:text-primary/80 transition-colors">
                  View Details <ChevronRight className="size-3" />
                </button>
                <button className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors">
                  Open Project <ExternalLink className="size-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
