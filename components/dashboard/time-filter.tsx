"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const filters = ["Today", "This Week", "This month", "Quarter"];

export function TimeFilter() {
  const [active, setActive] = useState("Today");

  return (
    <div className="inline-flex items-center rounded-lg border border-border bg-card p-1">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setActive(filter)}
          className={cn(
            "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
            active === filter
              ? "bg-muted text-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
