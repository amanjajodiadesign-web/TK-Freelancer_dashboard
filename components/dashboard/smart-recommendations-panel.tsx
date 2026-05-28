"use client";

import {
  Lightbulb,
  ChevronRight,
  ArrowUpRight,
  Clock,
  Users,
  DollarSign,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { smartRecommendationsData } from "@/lib/dashboard-data";

const priorityConfig = {
  high: { bg: "bg-rose-100", text: "text-rose-700", border: "border-rose-200" },
  medium: { bg: "bg-amber-100", text: "text-amber-700", border: "border-amber-200" },
  low: { bg: "bg-slate-100", text: "text-slate-600", border: "border-slate-200" },
};

const effortConfig = {
  low: { label: "Quick Win", color: "text-emerald-600" },
  medium: { label: "Medium Effort", color: "text-amber-600" },
  high: { label: "Major Initiative", color: "text-rose-600" },
};

const categoryIcons = {
  "Resource Optimization": Users,
  "Process Improvement": Clock,
  "Risk Mitigation": ArrowUpRight,
  "Cost Optimization": DollarSign,
};

export function SmartRecommendationsPanel() {
  return (
    <div className="rounded-lg border border-border bg-card transition-all duration-200 hover:shadow-md hover:shadow-foreground/[0.03]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500">
            <Lightbulb className="size-4.5 text-white" strokeWidth={1.75} />
          </div>
          <div>
            <h3 className="text-[13px] font-semibold text-foreground">Smart Recommendations</h3>
            <p className="text-[11px] text-muted-foreground">
              AI-powered optimization suggestions
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
            {smartRecommendationsData.length} Opportunities
          </span>
        </div>
      </div>

      {/* Recommendations */}
      <div className="p-4 space-y-3">
        {smartRecommendationsData.map((rec) => {
          const priorityStyles = priorityConfig[rec.priority];
          const effortInfo = effortConfig[rec.effort];
          const CategoryIcon = categoryIcons[rec.category as keyof typeof categoryIcons] || Lightbulb;

          return (
            <div
              key={rec.id}
              className="rounded-lg border border-border bg-muted/20 p-4 transition-all hover:bg-muted/30 hover:shadow-sm"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex size-8 items-center justify-center rounded-md bg-primary/10">
                    <CategoryIcon className="size-4 text-primary" strokeWidth={1.75} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        {rec.category}
                      </span>
                      <span className={cn(
                        "rounded-md border px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider",
                        priorityStyles.bg,
                        priorityStyles.text,
                        priorityStyles.border
                      )}>
                        {rec.priority} priority
                      </span>
                    </div>
                    <h4 className="text-[13px] font-semibold text-foreground">
                      {rec.title}
                    </h4>
                  </div>
                </div>
                <span className={cn("text-[10px] font-medium", effortInfo.color)}>
                  {effortInfo.label}
                </span>
              </div>

              {/* Description */}
              <p className="text-[11px] text-muted-foreground leading-relaxed mb-3">
                {rec.description}
              </p>

              {/* Impact & Teams */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-1.5">
                    <ArrowUpRight className="size-3 text-emerald-600" />
                    <span className="text-[10px] font-medium text-emerald-700">
                      {rec.impact}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <DollarSign className="size-3 text-muted-foreground" />
                    <span className="text-[10px] text-foreground font-medium">
                      {rec.estimatedSavings}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="size-3 text-muted-foreground" />
                  <span className="text-[10px] text-muted-foreground">
                    {rec.affectedTeams.join(", ")}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-border/50">
                <button className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
                  <Check className="size-3" />
                  Apply Recommendation
                </button>
                <button className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors">
                  View Details <ChevronRight className="size-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="border-t border-border px-6 py-3 flex items-center justify-between">
        <span className="text-[10px] text-muted-foreground">
          Recommendations updated hourly based on team activity
        </span>
        <button className="text-[11px] font-semibold text-primary hover:text-primary/80 transition-colors">
          Configure AI Settings →
        </button>
      </div>
    </div>
  );
}
