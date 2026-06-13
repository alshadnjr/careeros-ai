"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Bell, Command, Search, Sun, Moon, ChevronRight } from "lucide-react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useCommandPaletteStore } from "@/store/useCommandPaletteStore";

const BREADCRUMB_MAP: Record<string, string> = {
  dashboard: "Dashboard",
  opportunities: "Opportunities",
  applications: "Applications",
  companies: "Companies",
  resumes: "Resumes",
  readiness: "Readiness",
  roadmaps: "Roadmap",
  network: "Network",
  achievements: "Achievements",
  coach: "AI Coach",
  settings: "Settings",
};

export function TopBar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const { setOpen } = useCommandPaletteStore();
  const pathname = usePathname();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const segments = pathname.split("/").filter(Boolean);
  const currentPage = segments.length > 0 ? BREADCRUMB_MAP[segments[0]] ?? segments[0] : "Dashboard";

  return (
    <header className="glass-topbar flex h-[--topbar-height] items-center justify-between gap-4 px-4 no-print">
      {/* Left: Breadcrumb + Search */}
      <div className="flex flex-1 items-center gap-4">
        <div className="flex items-center gap-1.5 text-sm">
          <span className="text-muted-foreground/60">CareerOS</span>
          <ChevronRight className="h-3 w-3 text-muted-foreground/40" />
          <span className="font-medium">{currentPage}</span>
        </div>

        <button
          className="group ml-auto flex h-9 w-full max-w-sm items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 text-sm text-muted-foreground transition-all duration-150 hover:border-primary/30 hover:bg-accent hover:text-accent-foreground focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30"
          onClick={() => setOpen(true)}
        >
          <Search className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-110" />
          <span className="flex-1 text-left">Search...</span>
          <div className="flex items-center gap-1 rounded-md border border-border bg-surface-200 px-1.5 py-0.5">
            <Command className="h-3 w-3" />
            <span className="text-2xs font-medium">K</span>
          </div>
        </button>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1.5">
        {mounted && (
          <button
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-all duration-150 hover:bg-accent hover:text-accent-foreground"
            data-tooltip={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 transition-transform duration-300 hover:rotate-45" />
            ) : (
              <Moon className="h-4 w-4 transition-transform duration-300 hover:-rotate-12" />
            )}
          </button>
        )}

        <button
          className="relative flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-all duration-150 hover:bg-accent hover:text-accent-foreground"
          data-tooltip="Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-2 top-2 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-status-pulse-red rounded-full bg-status-red opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-status-red" />
          </span>
        </button>

        <div className="ml-1.5 h-6 w-px bg-border" />

        <button
          className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted transition-all duration-150 hover:border-primary/30 hover:bg-accent"
          data-tooltip="Account"
        >
          <motion.div
            className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-2xs font-semibold text-primary-foreground"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            AC
          </motion.div>
        </button>
      </div>
    </header>
  );
}
