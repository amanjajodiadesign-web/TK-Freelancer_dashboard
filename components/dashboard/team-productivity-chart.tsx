"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { teamProductivityData } from "@/lib/dashboard-data";

export function TeamProductivityChart() {
  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-foreground">Team Productivity</h3>
          <p className="text-sm text-muted-foreground">8-week trend vs target</p>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="size-2 rounded-full" style={{ backgroundColor: "#7c6ce8" }} />
            <span className="text-muted-foreground">Actual</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="size-2 rounded-full bg-gray-300" />
            <span className="text-muted-foreground">Target</span>
          </div>
        </div>
      </div>
      <div className="h-64 sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={teamProductivityData}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e5e7eb"
              vertical={false}
            />
            <XAxis
              dataKey="week"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6b7280", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6b7280", fontSize: 12 }}
              domain={[0, 100]}
              ticks={[0, 30, 60, 90]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Line
              type="monotone"
              dataKey="target"
              stroke="#d1d5db"
              strokeWidth={2}
              dot={{ fill: "#d1d5db", r: 4, strokeWidth: 0 }}
            />
            <Line
              type="monotone"
              dataKey="actual"
              stroke="#7c6ce8"
              strokeWidth={2}
              dot={{ fill: "#7c6ce8", r: 4, strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
