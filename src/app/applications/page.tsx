"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase, Loader2, ArrowRight, CalendarDays, Building2, Clock,
  CheckCircle2, XCircle, ChevronRight, Zap, Award, Plus, Filter,
} from "lucide-react";
import { useApplicationStore, type ApplicationStatus } from "@/store/useApplicationStore";
import { cn } from "@/lib/utils";
import Link from "next/link";

const PIPELINE_CONFIG: { key: ApplicationStatus; label: string; color: string; icon: React.ElementType }[] = [
  { key: "INTERESTED", label: "Interested", color: "border-t-blue-500", icon: Zap },
  { key: "APPLIED", label: "Applied", color: "border-t-cyan-500", icon: CheckCircle2 },
  { key: "RESUME_SCREENING", label: "Screening", color: "border-t-teal-500", icon: Clock },
  { key: "ONLINE_ASSESSMENT", label: "OA", color: "border-t-amber-500", icon: Clock },
  { key: "TECHNICAL_INTERVIEW", label: "Technical", color: "border-t-orange-500", icon: Briefcase },
  { key: "HR_INTERVIEW", label: "HR", color: "border-t-purple-500", icon: Briefcase },
  { key: "FINAL_ROUND", label: "Final", color: "border-t-pink-500", icon: Briefcase },
  { key: "OFFER", label: "Offer", color: "border-t-green-500", icon: Award },
  { key: "REJECTED", label: "Rejected", color: "border-t-red-500", icon: XCircle },
  { key: "WITHDRAWN", label: "Withdrawn", color: "border-t-gray-500", icon: XCircle },
];

const STATUS_TRANSITIONS: Record<ApplicationStatus, ApplicationStatus[]> = {
  INTERESTED: ["APPLIED", "WITHDRAWN"],
  APPLIED: ["RESUME_SCREENING", "REJECTED", "WITHDRAWN"],
  RESUME_SCREENING: ["ONLINE_ASSESSMENT", "TECHNICAL_INTERVIEW", "REJECTED", "WITHDRAWN"],
  ONLINE_ASSESSMENT: ["TECHNICAL_INTERVIEW", "REJECTED", "WITHDRAWN"],
  TECHNICAL_INTERVIEW: ["HR_INTERVIEW", "FINAL_ROUND", "REJECTED", "WITHDRAWN"],
  HR_INTERVIEW: ["FINAL_ROUND", "REJECTED", "WITHDRAWN"],
  FINAL_ROUND: ["OFFER", "REJECTED", "WITHDRAWN"],
  OFFER: [],
  REJECTED: [],
  WITHDRAWN: [],
};

export default function ApplicationsPage() {
  const { getPipelineGroups, loading, fetchApplications, updateStatus, deleteApplication } = useApplicationStore();

  React.useEffect(() => { fetchApplications(); }, [fetchApplications]);

  const groups = getPipelineGroups();
  const activeGroups = groups.filter(g => g.items.length > 0 && g.key !== "REJECTED" && g.key !== "WITHDRAWN");
  const terminalGroups = groups.filter(g => g.key === "REJECTED" || g.key === "WITHDRAWN");
  const totalCount = groups.reduce((s, g) => s + g.items.length, 0);
  const activeCount = activeGroups.reduce((s, g) => s + g.items.length, 0);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Applications</h1>
          <p className="mt-0.5 text-sm text-muted-foreground flex items-center gap-2">
            <Briefcase className="h-3.5 w-3.5" />
            {loading ? "Loading..." : `${activeCount} active · ${totalCount} total`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/opportunities" className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-all duration-150 hover:bg-primary/90">
            <Plus className="h-4 w-4" /> Add
          </Link>
        </div>
      </div>

      {/* Loading */}
      {loading && totalCount === 0 && (
        <div className="flex items-center justify-center py-24">
          <div className="text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-muted-foreground" />
            <p className="mt-3 text-sm text-muted-foreground">Loading applications...</p>
          </div>
        </div>
      )}

      {/* Empty state */}
      {!loading && totalCount === 0 && (
        <div className="flex items-center justify-center py-20">
          <div className="text-center max-w-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
              <Briefcase className="h-8 w-8 text-muted-foreground/50" />
            </div>
            <h2 className="mt-4 text-lg font-semibold">No applications yet</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Start by applying to opportunities from the Opportunities page. Your pipeline will appear here.
            </p>
            <Link href="/opportunities" className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-all duration-150 hover:bg-primary/90">
              Browse Opportunities <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}

      {/* Pipeline */}
      {!loading && totalCount > 0 && (
        <>
          {/* Pipeline summary */}
          <div className="flex flex-wrap gap-2">
            {PIPELINE_CONFIG.filter(c => groups.find(g => g.key === c.key)?.items.length).map((cfg) => {
              const count = groups.find(g => g.key === cfg.key)?.items.length ?? 0;
              if (count === 0) return null;
              const Icon = cfg.icon;
              return (
                <div key={cfg.key} className={cn("glass-card flex items-center gap-2 px-3 py-2", cfg.color.replace("border-t-", "border-l-"))}>
                  <Icon className="h-3.5 w-3.5" />
                  <span className="text-sm font-medium">{cfg.label}</span>
                  <span className={cn("tag", cfg.key === "OFFER" ? "tag-green" : cfg.key === "REJECTED" ? "tag-red" : "tag-default")}>
                    {count}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Kanban columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
            {activeGroups.map((group) => {
              const cfg = PIPELINE_CONFIG.find(c => c.key === group.key);
              if (!cfg) return null;
              const Icon = cfg.icon;
              return (
                <motion.div
                  key={group.key}
                  layout
                  className={cn("glass-card overflow-hidden", cfg.color)}
                >
                  {/* Column header */}
                  <div className="flex items-center justify-between border-b border-border px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      <span className="text-sm font-medium">{group.label}</span>
                    </div>
                    <span className="tag tag-default">{group.items.length}</span>
                  </div>

                  {/* Cards */}
                  <div className="space-y-2 p-2">
                    <AnimatePresence mode="popLayout">
                      {group.items.map((app) => (
                        <motion.div
                          key={app.id}
                          layout
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.98 }}
                          transition={{ type: "spring", stiffness: 300, damping: 25, mass: 0.6 }}
                          className="glass-card p-2.5 hover-lift cursor-pointer"
                        >
                          <div className="text-sm font-medium leading-snug line-clamp-2">
                            {app.opportunity.title}
                          </div>
                          <div className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Building2 className="h-3 w-3" />
                            <span className="truncate">{app.opportunity.company.name}</span>
                          </div>
                          <div className="mt-1 flex items-center gap-2 text-2xs text-muted-foreground">
                            <CalendarDays className="h-3 w-3" />
                            <span>
                              {app.interestedAt
                                ? new Date(app.interestedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })
                                : "—"}
                            </span>
                          </div>
                          {app.opportunity.matchScore !== null && (
                            <div className="mt-2 flex items-center gap-2">
                              <div className="score-bar flex-1">
                                <div className={cn(
                                  "score-bar-fill",
                                  app.opportunity.matchScore >= 80 ? "high" : app.opportunity.matchScore >= 50 ? "mid" : "low"
                                )} style={{ width: `${app.opportunity.matchScore}%` }} />
                              </div>
                              <span className="text-2xs font-medium tabular-nums">{Math.round(app.opportunity.matchScore)}%</span>
                            </div>
                          )}
                          {/* Quick actions */}
                          <div className="mt-2 flex gap-1.5">
                            {STATUS_TRANSITIONS[group.key].slice(0, 2).map((next) => {
                              const nextCfg = PIPELINE_CONFIG.find(c => c.key === next);
                              return nextCfg ? (
                                <button
                                  key={next}
                                  onClick={(e) => { e.stopPropagation(); updateStatus(app.id, next); }}
                                  className={cn(
                                    "flex-1 inline-flex h-6 items-center justify-center rounded-md text-2xs font-medium transition-all duration-150",
                                    next === "REJECTED" ? "bg-status-red/10 text-status-red hover:bg-status-red/20" :
                                    next === "WITHDRAWN" ? "bg-muted text-muted-foreground hover:bg-accent" :
                                    "bg-primary/10 text-primary hover:bg-primary/20"
                                  )}
                                >
                                  {nextCfg.label} <ChevronRight className="ml-0.5 h-3 w-3" />
                                </button>
                              ) : null;
                            })}
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Terminal (Rejected / Withdrawn) */}
          {terminalGroups.some(g => g.items.length > 0) && (
            <details className="group">
              <summary className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
                <ChevronRight className="h-4 w-4 transition-transform duration-200 group-open:rotate-90" />
                <span>Closed applications</span>
                <span className="tag tag-default">
                  {terminalGroups.reduce((s, g) => s + g.items.length, 0)}
                </span>
              </summary>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2">
                {terminalGroups.map((group) => {
                  const cfg = PIPELINE_CONFIG.find(c => c.key === group.key)!;
                  const Icon = cfg.icon;
                  return group.items.map((app) => (
                    <div key={app.id} className="glass-card flex items-center justify-between p-2.5 opacity-60">
                      <div className="flex items-center gap-2 min-w-0">
                        <Icon className="h-4 w-4 shrink-0" />
                        <div className="min-w-0">
                          <div className="truncate text-sm">{app.opportunity.title}</div>
                          <div className="text-xs text-muted-foreground">{app.opportunity.company.name}</div>
                        </div>
                      </div>
                      <button
                        onClick={() => deleteApplication(app.id)}
                        className="inline-flex h-7 items-center rounded-md border border-border px-2 text-2xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                      >
                        Remove
                      </button>
                    </div>
                  ));
                })}
              </div>
            </details>
          )}
        </>
      )}
    </div>
  );
}
