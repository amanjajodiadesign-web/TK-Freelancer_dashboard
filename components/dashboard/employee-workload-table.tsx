"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { employeeWorkloadData } from "@/lib/dashboard-data";

const workloadColors = {
  Balanced: "text-emerald-600",
  Busy: "text-amber-600",
  Overloaded: "text-red-500",
};

const availabilityColors = {
  Available: "text-emerald-600",
  "off today": "text-muted-foreground",
};

export function EmployeeWorkloadTable() {
  return (
    <div className="h-full rounded-xl border border-border bg-card shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5 sm:p-6">
        <div>
          <h3 className="font-semibold text-foreground">Employee workload</h3>
          <p className="text-sm text-muted-foreground">
            Live view of assignments and capacity
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            Export
          </Button>
          <Button size="sm">View All</Button>
        </div>
      </div>
      <div className="w-full overflow-x-auto">
        <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="text-xs text-muted-foreground">
              Employees
            </TableHead>
            <TableHead className="text-xs text-muted-foreground">
              Role
            </TableHead>
            <TableHead className="text-xs text-muted-foreground text-center">
              Assigned
            </TableHead>
            <TableHead className="text-xs text-muted-foreground text-center">
              Completed
            </TableHead>
            <TableHead className="text-xs text-muted-foreground">
              Productivity
            </TableHead>
            <TableHead className="text-xs text-muted-foreground">
              Workload
            </TableHead>
            <TableHead className="text-xs text-muted-foreground">
              Availability
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {employeeWorkloadData.map((employee) => (
            <TableRow key={employee.name} className="hover:bg-muted/50">
              <TableCell className="font-medium text-foreground">
                {employee.name}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {employee.role}
              </TableCell>
              <TableCell className="text-center text-muted-foreground">
                {employee.assigned}
              </TableCell>
              <TableCell className="text-center text-muted-foreground">
                {employee.completed}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${employee.productivity}%` }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {employee.productivity}%
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-1.5">
                  <div
                    className={cn(
                      "size-1.5 rounded-full",
                      employee.workload === "Balanced" && "bg-emerald-500",
                      employee.workload === "Busy" && "bg-amber-500",
                      employee.workload === "Overloaded" && "bg-red-500"
                    )}
                  />
                  <span className={cn("text-sm", workloadColors[employee.workload])}>
                    {employee.workload}
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-1.5">
                  <div
                    className={cn(
                      "size-1.5 rounded-full",
                      employee.availability === "Available"
                        ? "bg-emerald-500"
                        : "bg-muted-foreground"
                    )}
                  />
                  <span
                    className={cn(
                      "text-sm",
                      availabilityColors[employee.availability]
                    )}
                  >
                    {employee.availability}
                  </span>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        </Table>
      </div>
    </div>
  );
}
