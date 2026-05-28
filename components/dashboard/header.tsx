"use client";

import { Search, Plus, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MobileSidebarTrigger } from "./sidebar";

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card px-4 md:px-6">
      {/* Mobile Menu & Search */}
      <div className="flex items-center gap-3 flex-1">
        <MobileSidebarTrigger onClick={onMenuClick} />
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search employees, projects, tasks......"
            className="h-10 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 md:gap-4">
        <Button size="sm" className="gap-1.5 hidden sm:flex">
          <Plus className="size-4" />
          New Project
        </Button>
        <Button size="icon-sm" className="sm:hidden">
          <Plus className="size-4" />
        </Button>

        <button className="relative rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <Bell className="size-5" />
        </button>

        <div className="flex items-center gap-3">
          <Avatar className="size-9 border border-border">
            <AvatarFallback className="bg-emerald-100 text-emerald-700 text-xs font-medium">
              EM
            </AvatarFallback>
          </Avatar>
          <div className="hidden flex-col md:flex">
            <span className="text-sm font-medium text-foreground">
              Ellis Morgan
            </span>
            <span className="text-xs text-muted-foreground">Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}
