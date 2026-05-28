"use client";

import { useState } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Header } from "@/components/dashboard/header";
import { KPICards } from "@/components/dashboard/kpi-cards";
import { TimeFilter } from "@/components/dashboard/time-filter";
import { TeamProductivityChart } from "@/components/dashboard/team-productivity-chart";
import { WeeklyTaskChart } from "@/components/dashboard/weekly-task-chart";
import { WorkloadDistributionChart } from "@/components/dashboard/workload-distribution-chart";
import { EmployeeWorkloadTable } from "@/components/dashboard/employee-workload-table";
import { ProjectHealthCard } from "@/components/dashboard/project-health-card";
import { QuickApprovalsCard } from "@/components/dashboard/quick-approvals-card";
import { SmartInsightsCard } from "@/components/dashboard/smart-insights-card";

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className="lg:pl-60">
        {/* Header */}
        <Header onMenuClick={() => setSidebarOpen(true)} />

        {/* Dashboard Content */}
        <main className="p-4 sm:p-5 md:p-6 lg:p-8">
          {/* Page Title and Filter */}
          <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-xl md:text-2xl font-semibold text-foreground">
                Good Morning, Ellis
              </h1>
              <p className="text-sm text-muted-foreground">
                {"Here's how your team is performing this week."}
              </p>
            </div>
            <TimeFilter />
          </div>

          {/* KPI Cards */}
          <div className="mb-6 sm:mb-8">
            <KPICards />
          </div>

          {/* Charts Row */}
          <div className="mb-6 grid items-stretch gap-6 sm:mb-8 lg:grid-cols-5 lg:gap-7">
            <div className="lg:col-span-3">
              <TeamProductivityChart />
            </div>
            <div className="lg:col-span-2">
              <WorkloadDistributionChart />
            </div>
          </div>

          {/* Second Charts Row */}
          <div className="mb-6 grid items-stretch gap-6 sm:mb-8 lg:grid-cols-5 lg:gap-7">
            <div className="lg:col-span-3">
              <WeeklyTaskChart />
            </div>
            <div className="lg:col-span-2">
              <ProjectHealthCard />
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid items-stretch gap-6 lg:grid-cols-5 lg:gap-7">
            <div className="lg:col-span-3">
              <EmployeeWorkloadTable />
            </div>
            <div className="space-y-6 lg:col-span-2 lg:space-y-7">
              <QuickApprovalsCard />
              <SmartInsightsCard />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
