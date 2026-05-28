"use client";

import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { smartInsightsData } from "@/lib/dashboard-data";

const typeIcons = {
  warning: AlertCircle,
  alert: AlertTriangle,
  success: CheckCircle2,
};

const typeColors = {
  warning: "text-red-500",
  alert: "text-amber-500",
  success: "text-emerald-500",
};

const actionColors = {
  warning: "text-red-600 hover:text-red-700",
  alert: "text-amber-600 hover:text-amber-700",
  success: "text-emerald-600 hover:text-emerald-700",
};

export function SmartInsightsCard() {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-2">
        <Sparkles className="size-5 text-blue-500" />
        <div>
          <h3 className="font-semibold text-foreground">Smart insights</h3>
          <p className="text-sm text-muted-foreground">
            AI-generated suggestions
          </p>
        </div>
      </div>
      <div className="space-y-3.5">
        {smartInsightsData.map((insight) => {
          const Icon = typeIcons[insight.type];
          return (
            <div
              key={insight.id}
              className="flex items-start gap-3 rounded-lg p-2"
            >
              <Icon className={cn("size-5 mt-0.5", typeColors[insight.type])} />
              <div className="flex-1">
                <p className="text-sm text-foreground">{insight.message}</p>
                <button
                  className={cn(
                    "mt-1 text-xs font-medium",
                    actionColors[insight.type]
                  )}
                >
                  {insight.action}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
