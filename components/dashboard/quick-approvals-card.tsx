"use client";

import { Check, X, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { quickApprovalsData } from "@/lib/dashboard-data";

const typeColors = {
  LEAVE: "bg-emerald-100 text-emerald-700",
  INVOICE: "bg-amber-100 text-amber-700",
  TIMESHEET: "bg-blue-100 text-blue-700",
};

export function QuickApprovalsCard() {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-foreground">Quick approvals</h3>
          <p className="text-sm text-muted-foreground">5 Pending</p>
        </div>
        <button className="text-sm font-medium text-primary hover:underline">
          View All
        </button>
      </div>
      <div className="space-y-3.5">
        {quickApprovalsData.map((approval) => (
          <div
            key={approval.id}
            className="flex items-center gap-3 rounded-lg border border-border p-3"
          >
            <Avatar className="size-9 border border-border">
              <AvatarFallback className="bg-muted text-xs font-medium">
                <Calendar className="size-4 text-muted-foreground" />
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-medium text-foreground truncate">
                  {approval.name}
                </span>
                <span
                  className={cn(
                    "rounded px-1.5 py-0.5 text-[10px] font-medium uppercase",
                    typeColors[approval.type]
                  )}
                >
                  {approval.type}
                </span>
              </div>
              <p className="text-xs text-muted-foreground truncate">
                {approval.description}
              </p>
            </div>
            <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
              {approval.value}
            </span>
            <div className="flex items-center gap-1">
              <button className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
                <X className="size-4" />
              </button>
              <button className="rounded-lg bg-emerald-500 p-1.5 text-white hover:bg-emerald-600">
                <Check className="size-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
