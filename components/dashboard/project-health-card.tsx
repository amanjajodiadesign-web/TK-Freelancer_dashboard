"use client";

import { cn } from "@/lib/utils";
import { projectHealthData } from "@/lib/dashboard-data";

const statusColors = {
  "AT RISK": "bg-red-100 text-red-700",
  HEALTHY: "bg-emerald-100 text-emerald-700",
  DELAYED: "bg-blue-100 text-blue-700",
};

const progressColors = {
  "AT RISK": "bg-red-500",
  HEALTHY: "bg-emerald-500",
  DELAYED: "bg-blue-500",
};

export function ProjectHealthCard() {
  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-foreground">Project Health</h3>
          <p className="text-sm text-muted-foreground">5 Active Projects</p>
        </div>
        <button className="text-sm font-medium text-primary hover:underline">
          View All
        </button>
      </div>
      <div className="space-y-4">
        {projectHealthData.map((project) => (
          <div key={project.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-medium text-foreground">{project.name}</span>
              <span
                className={cn(
                  "rounded-md px-2 py-0.5 text-xs font-medium",
                  statusColors[project.status]
                )}
              >
                {project.status}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className={cn(
                  "h-full rounded-full transition-all",
                  progressColors[project.status]
                )}
                style={{ width: `${project.progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>
                {project.members} members · due {project.dueDate}
              </span>
              <span>{project.progress}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
