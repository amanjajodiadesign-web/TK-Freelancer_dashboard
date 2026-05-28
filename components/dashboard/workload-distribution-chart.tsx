"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { workloadDistributionData } from "@/lib/dashboard-data";

export function WorkloadDistributionChart() {
  const total = workloadDistributionData.reduce(
    (acc, item) => acc + item.value,
    0
  );

  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <h3 className="font-semibold text-foreground">Workload distribution</h3>
        <p className="text-sm text-muted-foreground">{total} employees</p>
      </div>
      <div className="flex flex-1 flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
        <div className="h-40 w-40 flex-shrink-0 self-center sm:h-44 sm:w-44">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={workloadDistributionData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {workloadDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="w-full space-y-3">
          {workloadDistributionData.map((item) => (
            <div key={item.name} className="flex items-center gap-3">
              <div
                className="size-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-foreground">{item.name}</span>
              <span className="ml-auto text-sm font-medium text-muted-foreground">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
