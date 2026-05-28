"use client";

import { useState } from "react";
import {
  Brain,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Zap,
  ChevronRight,
  Play,
  Pause,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { aiInsightsData } from "@/lib/dashboard-data";

const impactColors = {
  critical: "bg-rose-50 text-rose-700 border-rose-200",
  high: "bg-amber-50 text-amber-700 border-amber-200",
  medium: "bg-sky-50 text-sky-700 border-sky-200",
  low: "bg-slate-50 text-slate-600 border-slate-200",
};

const confidenceColor = (confidence: number) => {
  if (confidence >= 90) return "text-emerald-600";
  if (confidence >= 80) return "text-sky-600";
  return "text-amber-600";
};

export function AIInsightsWidget() {
  const [activeTab, setActiveTab] = useState<"predictions" | "automations">("predictions");

  return (
    <div className="rounded-lg border border-border bg-card transition-all duration-200 hover:shadow-md hover:shadow-foreground/[0.03]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600">
            <Brain className="size-4.5 text-white" strokeWidth={1.75} />
          </div>
          <div>
            <h3 className="text-[13px] font-semibold text-foreground">AI Command Center</h3>
            <p className="text-[11px] text-muted-foreground">
              Predictive analytics & automations
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-full bg-muted/50 px-3 py-1.5">
            <div className={cn(
              "size-2 rounded-full",
              aiInsightsData.summary.trend === "improving" ? "bg-emerald-500" : "bg-amber-500"
            )} />
            <span className="text-[11px] font-medium text-muted-foreground">
              Risk Score: {aiInsightsData.summary.riskScore}/100
            </span>
            {aiInsightsData.summary.trend === "improving" ? (
              <TrendingDown className="size-3 text-emerald-500" />
            ) : (
              <TrendingUp className="size-3 text-amber-500" />
            )}
          </div>
          <span className="text-[10px] text-muted-foreground">
            Updated {aiInsightsData.summary.lastUpdated}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        <button
          onClick={() => setActiveTab("predictions")}
          className={cn(
            "flex-1 px-4 py-3 text-[12px] font-medium transition-colors",
            activeTab === "predictions"
              ? "border-b-2 border-primary text-primary"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Predictions ({aiInsightsData.predictions.length})
        </button>
        <button
          onClick={() => setActiveTab("automations")}
          className={cn(
            "flex-1 px-4 py-3 text-[12px] font-medium transition-colors",
            activeTab === "automations"
              ? "border-b-2 border-primary text-primary"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Automations ({aiInsightsData.automations.length})
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {activeTab === "predictions" ? (
          <div className="space-y-3">
            {aiInsightsData.predictions.map((prediction) => (
              <div
                key={prediction.id}
                className="rounded-lg border border-border bg-muted/20 p-4 transition-all hover:bg-muted/30"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <span className={cn(
                        "rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                        impactColors[prediction.impact]
                      )}>
                        {prediction.impact}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {prediction.category}
                      </span>
                    </div>
                    <p className="text-[12px] font-medium text-foreground leading-relaxed">
                      {prediction.prediction}
                    </p>
                    <div className="mt-3 flex items-center gap-4">
                      <div className="flex items-center gap-1.5">
                        <Zap className="size-3 text-amber-500" />
                        <span className="text-[11px] text-muted-foreground">Recommendation:</span>
                      </div>
                      <span className="text-[11px] text-foreground/80">{prediction.recommendation}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={cn(
                      "text-[18px] font-bold tabular-nums",
                      confidenceColor(prediction.confidence)
                    )}>
                      {prediction.confidence}%
                    </span>
                    <span className="text-[9px] uppercase tracking-wider text-muted-foreground">
                      Confidence
                    </span>
                  </div>
                </div>
                <button className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-primary hover:text-primary/80 transition-colors">
                  Take Action <ChevronRight className="size-3" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {aiInsightsData.automations.map((automation) => (
              <div
                key={automation.id}
                className="flex items-center justify-between rounded-lg border border-border bg-muted/20 p-4 transition-all hover:bg-muted/30"
              >
                <div className="flex items-center gap-3">
                  <button className={cn(
                    "flex size-8 items-center justify-center rounded-lg transition-colors",
                    automation.status === "active"
                      ? "bg-emerald-100 text-emerald-600 hover:bg-emerald-200"
                      : "bg-slate-100 text-slate-400 hover:bg-slate-200"
                  )}>
                    {automation.status === "active" ? (
                      <Pause className="size-3.5" />
                    ) : (
                      <Play className="size-3.5" />
                    )}
                  </button>
                  <div>
                    <p className="text-[12px] font-medium text-foreground">{automation.name}</p>
                    <p className="text-[10px] text-muted-foreground">
                      Triggered {automation.triggered} times · Last run {automation.lastRun}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-medium",
                    automation.status === "active"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  )}>
                    {automation.status}
                  </span>
                  <button className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
                    <RefreshCw className="size-3.5" />
                  </button>
                </div>
              </div>
            ))}
            <button className="mt-2 w-full rounded-lg border border-dashed border-border py-3 text-[11px] font-medium text-muted-foreground hover:border-primary hover:text-primary transition-colors">
              + Create New Automation
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
