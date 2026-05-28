"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, BarChart3, Activity, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { productivityTrendData } from "@/lib/dashboard-data";

type ViewType = "productivity" | "velocity" | "utilization";

export function ProductivityTrendChart() {
  const [view, setView] = useState<ViewType>("productivity");

  const views: { key: ViewType; label: string; icon: typeof TrendingUp }[] = [
    { key: "productivity", label: "Productivity", icon: TrendingUp },
    { key: "velocity", label: "Velocity", icon: Zap },
    { key: "utilization", label: "Utilization", icon: Activity },
  ];

  return (
    <div className="rounded-lg border border-border bg-card transition-all duration-200 hover:shadow-md hover:shadow-foreground/[0.03]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-lg bg-indigo-100">
            <BarChart3 className="size-4.5 text-indigo-600" strokeWidth={1.75} />
          </div>
          <div>
            <h3 className="text-[13px] font-semibold text-foreground">
              Productivity Trends
            </h3>
            <p className="text-[11px] text-muted-foreground">
              8-week performance analysis
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-muted/50 p-1">
          {views.map((v) => {
            const Icon = v.icon;
            return (
              <button
                key={v.key}
                onClick={() => setView(v.key)}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[11px] font-medium transition-all",
                  view === v.key
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="size-3" />
                {v.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Insights Strip */}
      <div className="grid grid-cols-3 gap-4 border-b border-border bg-muted/20 px-6 py-4">
        {productivityTrendData.insights.map((insight, i) => (
          <div key={i} className="text-center">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
              {insight.metric}
            </div>
            <div className="text-[16px] font-bold text-foreground">{insight.value}</div>
            <div className="text-[10px] text-muted-foreground">{insight.detail}</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="p-6">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            {view === "productivity" ? (
              <AreaChart data={productivityTrendData.weekly}>
                <defs>
                  <linearGradient id="productivityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis
                  dataKey="week"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 11 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 11 }}
                  domain={[60, 100]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    fontSize: "12px",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                  formatter={(value: number) => [`${value}%`, "Productivity"]}
                />
                <Area
                  type="monotone"
                  dataKey="productivity"
                  stroke="#4f46e5"
                  strokeWidth={2}
                  fill="url(#productivityGradient)"
                />
              </AreaChart>
            ) : view === "velocity" ? (
              <BarChart data={productivityTrendData.weekly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis
                  dataKey="week"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 11 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 11 }}
                  domain={[100, 200]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    fontSize: "12px",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                  formatter={(value: number) => [value, "Story Points"]}
                />
                <Bar
                  dataKey="velocity"
                  fill="#10b981"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={40}
                />
              </BarChart>
            ) : (
              <LineChart data={productivityTrendData.weekly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis
                  dataKey="week"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 11 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 11 }}
                  domain={[70, 100]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    fontSize: "12px",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                  formatter={(value: number) => [`${value}%`, "Utilization"]}
                />
                <Line
                  type="monotone"
                  dataKey="utilization"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  dot={{ fill: "#f59e0b", r: 4, strokeWidth: 0 }}
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Legend */}
      <div className="border-t border-border px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
            <span>
              <span className="font-semibold text-emerald-600">+11%</span> improvement vs previous 8 weeks
            </span>
          </div>
          <button className="text-[11px] font-semibold text-primary hover:text-primary/80 transition-colors">
            Download Report →
          </button>
        </div>
      </div>
    </div>
  );
}
