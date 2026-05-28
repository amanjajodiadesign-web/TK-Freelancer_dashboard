"use client";

import { useState } from "react";
import {
  ClipboardCheck,
  Clock,
  AlertCircle,
  Check,
  X,
  ChevronRight,
  Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { approvalCenterData, quickApprovalsData } from "@/lib/dashboard-data";

const typeColors = {
  LEAVE: "bg-sky-100 text-sky-700 border-sky-200",
  INVOICE: "bg-emerald-100 text-emerald-700 border-emerald-200",
  TIMESHEET: "bg-amber-100 text-amber-700 border-amber-200",
  EXPENSE: "bg-purple-100 text-purple-700 border-purple-200",
};

export function ApprovalCenter() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const { summary, categories, recentActivity } = approvalCenterData;

  return (
    <div className="rounded-lg border border-border bg-card transition-all duration-200 hover:shadow-md hover:shadow-foreground/[0.03]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-6 py-5">
        <div className="flex items-center gap-3">
          <div className={cn(
            "flex size-9 items-center justify-center rounded-lg",
            summary.urgent > 0 ? "bg-rose-100" : "bg-sky-100"
          )}>
            <ClipboardCheck className={cn(
              "size-4.5",
              summary.urgent > 0 ? "text-rose-600" : "text-sky-600"
            )} strokeWidth={1.75} />
          </div>
          <div>
            <h3 className="text-[13px] font-semibold text-foreground">Approval Center</h3>
            <p className="text-[11px] text-muted-foreground">
              {summary.pending} pending requests
            </p>
          </div>
        </div>
        {summary.urgent > 0 && (
          <div className="flex items-center gap-2 rounded-full bg-rose-100 px-3 py-1.5">
            <AlertCircle className="size-3 text-rose-600" />
            <span className="text-[11px] font-semibold text-rose-700">
              {summary.urgent} Urgent
            </span>
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-4 gap-3 p-4 border-b border-border bg-muted/20">
        <div className="text-center">
          <div className="text-[20px] font-bold tabular-nums text-foreground">
            {summary.pending}
          </div>
          <div className="text-[10px] text-muted-foreground">Pending</div>
        </div>
        <div className="text-center">
          <div className="text-[20px] font-bold tabular-nums text-rose-600">
            {summary.urgent}
          </div>
          <div className="text-[10px] text-muted-foreground">Urgent</div>
        </div>
        <div className="text-center">
          <div className="text-[20px] font-bold tabular-nums text-amber-600">
            {summary.overdueCount}
          </div>
          <div className="text-[10px] text-muted-foreground">Overdue</div>
        </div>
        <div className="text-center">
          <div className="text-[20px] font-bold tabular-nums text-foreground">
            {summary.avgWaitTime}
          </div>
          <div className="text-[10px] text-muted-foreground">Avg Wait</div>
        </div>
      </div>

      {/* Category Filters */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="size-3.5 text-muted-foreground" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Filter by Type
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveFilter("all")}
            className={cn(
              "rounded-md px-3 py-1.5 text-[11px] font-medium transition-colors",
              activeFilter === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-muted/50 text-muted-foreground hover:bg-muted"
            )}
          >
            All ({summary.pending})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveFilter(cat.name)}
              className={cn(
                "rounded-md px-3 py-1.5 text-[11px] font-medium transition-colors",
                activeFilter === cat.name
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted/50 text-muted-foreground hover:bg-muted"
              )}
            >
              {cat.name} ({cat.count})
              {cat.urgent > 0 && (
                <span className="ml-1.5 inline-flex size-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white">
                  {cat.urgent}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Pending Items */}
      <div className="p-4 space-y-2 max-h-80 overflow-y-auto">
        {quickApprovalsData.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 rounded-lg border border-border bg-muted/10 p-3.5 transition-all hover:bg-muted/30 hover:shadow-sm"
          >
            {/* Avatar */}
            <div className="flex size-10 items-center justify-center rounded-full bg-muted text-[12px] font-semibold text-foreground/70">
              {item.avatar}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[12px] font-semibold text-foreground truncate">
                  {item.name}
                </span>
                <span className={cn(
                  "rounded-md border px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider",
                  typeColors[item.type]
                )}>
                  {item.type}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground truncate">
                {item.description}
              </p>
            </div>

            {/* Value */}
            <div className="text-right">
              <div className="text-[13px] font-semibold tabular-nums text-foreground">
                {item.value}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1.5">
              <button className="flex size-8 items-center justify-center rounded-md bg-rose-100 text-rose-600 hover:bg-rose-200 transition-colors">
                <X className="size-4" strokeWidth={2} />
              </button>
              <button className="flex size-8 items-center justify-center rounded-md bg-emerald-100 text-emerald-600 hover:bg-emerald-200 transition-colors">
                <Check className="size-4" strokeWidth={2} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="border-t border-border p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Recent Activity
          </span>
          <button className="text-[11px] font-semibold text-primary hover:text-primary/80 transition-colors">
            View All →
          </button>
        </div>
        <div className="space-y-2">
          {recentActivity.map((activity, i) => (
            <div
              key={i}
              className="flex items-center gap-3 text-[11px]"
            >
              <div className={cn(
                "size-1.5 rounded-full",
                activity.action === "Approved" ? "bg-emerald-500" : "bg-rose-500"
              )} />
              <span className="text-foreground">
                <span className="font-medium">{activity.action}</span> {activity.item}
              </span>
              <span className="text-muted-foreground">by {activity.by}</span>
              <span className="ml-auto text-muted-foreground">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
