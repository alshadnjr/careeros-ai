"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Target,
  FileText,
  Building2,
  BarChart3,
  Map,
  Briefcase,
  Bot,
  Settings,
  Users,
  Award,
  ChevronLeft,
  Sparkles,
} from "lucide-react";

type NavItem = {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: "beta" | "soon";
};

const primaryNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Opportunities", href: "/opportunities", icon: Target },
  { label: "Applications", href: "/applications", icon: Briefcase },
  { label: "Companies", href: "/companies", icon: Building2 },
  { label: "Resumes", href: "/resumes", icon: FileText },
  { label: "Readiness", href: "/readiness", icon: BarChart3 },
  { label: "Roadmap", href: "/roadmaps", icon: Map },
];

const secondaryNav: NavItem[] = [
  { label: "Network", href: "/network", icon: Users },
  { label: "Achievements", href: "/achievements", icon: Award },
  { label: "AI Coach", href: "/coach", icon: Bot, badge: "beta" },
  { label: "Settings", href: "/settings", icon: Settings },
];

function NavLink({ item, collapsed, pathname }: { item: NavItem; collapsed: boolean; pathname: string }) {
  const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
  return (
    <Link
      href={item.href}
      className={cn(
        "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150",
        isActive
          ? "text-primary"
          : "text-muted-foreground hover:text-accent-foreground",
        collapsed && "justify-center px-2"
      )}
      title={collapsed ? item.label : undefined}
    >
      {isActive && (
        <motion.div
          layoutId="sidebar-active"
          className="absolute inset-0 rounded-lg bg-primary/10"
          transition={{ type: "spring", stiffness: 400, damping: 30, mass: 0.5 }}
        />
      )}
      {!isActive && (
        <div className="absolute inset-0 rounded-lg opacity-0 transition-opacity duration-150 group-hover:opacity-100" style={{ background: "hsl(var(--accent))" }} />
      )}
      <item.icon className="relative z-10 h-4 w-4 shrink-0" />
      {!collapsed && (
        <>
          <span className="relative z-10 flex-1 truncate">{item.label}</span>
          {item.badge && (
            <span className="relative z-10 inline-flex items-center gap-1 rounded-full bg-primary/20 px-2 py-0.5 text-2xs font-medium uppercase text-primary">
              {item.badge === "beta" && <Sparkles className="h-2.5 w-2.5" />}
              {item.badge}
            </span>
          )}
        </>
      )}
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <aside
      className={cn(
        "glass-sidebar flex flex-col transition-all duration-300 ease-out-expo no-print",
        collapsed ? "w-[--sidebar-collapsed-width]" : "w-[--sidebar-width]"
      )}
    >
      <div
        className={cn(
          "flex h-[--topbar-height] items-center border-b border-border px-4",
          collapsed && "justify-center px-0"
        )}
      >
        <Link href="/dashboard" className="flex items-center gap-2.5 group">
          <motion.div
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-primary-foreground">
              {/* Compass needle */}
              <path d="M12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5Z" fill="currentColor" opacity="0.9"/>
              <circle cx="12" cy="12" r="2" fill="hsl(var(--primary-foreground))" opacity="0.4"/>
              {/* Code grid overlay */}
              <path d="M3 12h2m14 0h2M12 3v2m0 14v2" stroke="currentColor" strokeWidth="0.75" opacity="0.5"/>
              <path d="M7 7l2 2-2 2M17 7l-2 2 2 2" stroke="currentColor" strokeWidth="0.75" opacity="0.3"/>
            </svg>
          </motion.div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.15 }}
                className="font-display text-base font-semibold tracking-tight"
              >
                CareerOS
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-2 py-4">
        <div className="flex flex-col gap-0.5">
          <div className="mb-1 px-3 text-2xs font-medium uppercase tracking-wider text-muted-foreground/60">
            {!collapsed && "Main"}
          </div>
          {primaryNav.map((item) => (
            <NavLink key={item.href} item={item} collapsed={collapsed} pathname={pathname} />
          ))}
        </div>

        <div className="my-4 border-t border-border" />

        <div className="flex flex-col gap-0.5">
          <div className="mb-1 px-3 text-2xs font-medium uppercase tracking-wider text-muted-foreground/60">
            {!collapsed && "More"}
          </div>
          {secondaryNav.map((item) => (
            <NavLink key={item.href} item={item} collapsed={collapsed} pathname={pathname} />
          ))}
        </div>
      </nav>

      <div className="border-t border-border p-2">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-accent-foreground",
            collapsed && "justify-center px-2"
          )}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <ChevronLeft
            className={cn(
              "h-4 w-4 transition-all duration-300 ease-out-expo",
              collapsed && "rotate-180"
            )}
          />
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
