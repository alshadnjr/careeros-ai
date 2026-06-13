"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Target, FileText, Building2, BarChart3, ArrowUpRight, Clock, MapPin, Globe, Sparkles,
  TrendingUp, BookOpen, Code, Zap, Award, Flame, CalendarDays, Plus,
} from "lucide-react";
import { useOpportunityStore } from "@/store/useOpportunityStore";
import { cn } from "@/lib/utils";
import Link from "next/link";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 0.08 } },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 200, damping: 25, mass: 0.7 } },
} as const;

function MetricCard({ label, value, delta, trend, accent }: {
  label: string; value: string; delta: string; trend: "positive" | "negative" | "neutral"; accent: string;
}) {
  return (
    <motion.div variants={itemVariants} className={cn("glass-card metric-card p-3", accent)}>
      <div className="metric-label">{label}</div>
      <div className="metric-value mt-1">{value}</div>
      <div className={cn("metric-delta mt-1", trend === "positive" ? "positive" : trend === "negative" ? "negative" : "neutral")}>{delta}</div>
    </motion.div>
  );
}

function StreakRing({ streak, total }: { streak: number; total: number }) {
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(streak / Math.max(total, 1), 1);
  const offset = circumference * (1 - progress);

  return (
    <div className="relative flex items-center justify-center">
      <svg width="64" height="64" className="progress-ring">
        <circle className="progress-ring-bg" cx="32" cy="32" r={radius} />
        <circle
          className="progress-ring-circle"
          cx="32" cy="32" r={radius}
          stroke="hsl(var(--status-yellow))"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <Flame className="h-4 w-4 text-status-yellow" />
        <span className="text-xs font-bold tabular-nums">{streak}</span>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { opportunities, loading, fetchOpportunities } = useOpportunityStore();
  const [profile, setProfile] = React.useState<{
    name: string; readinessScore: number; skills: { name: string; proficiency: number; targetProficiency: number | null }[];
    learningStreak: number; longestStreak: number; dsaProblemsSolved: number; companyCount: number;
  } | null>(null);

  React.useEffect(() => {
    fetchOpportunities({ limit: 100 });
    fetch("/api/user/profile")
      .then((r) => r.json())
      .then((res) => {
        if (res.success && res.data) {
          const d = res.data;
          setProfile({
            name: d.name ?? "User",
            readinessScore: d.readinessScore ?? 0,
            skills: (d.skills ?? []).slice(0, 10),
            learningStreak: d.learningStreak ?? 0,
            longestStreak: d.longestStreak ?? d.learningStreak ?? 0,
            dsaProblemsSolved: d.dsaProblemsSolved ?? 0,
            companyCount: (d.targetCompanyIds ?? []).length,
          });
        }
      })
      .catch(() => { setProfile(null); });
  }, [fetchOpportunities]);

  const activeOpps = opportunities.filter((o) => o.isActive);
  const urgentOpps = activeOpps.filter((o) => o.daysRemaining <= 7).length;
  const soonOpps = activeOpps.filter((o) => o.daysRemaining > 7 && o.daysRemaining <= 21).length;
  const avgMatch = activeOpps.length > 0 ? Math.round(activeOpps.reduce((s, o) => s + (o.matchScore ?? 0), 0) / activeOpps.length) : 0;
  const topUrgent = activeOpps.filter((o) => o.daysRemaining <= 7).sort((a, b) => (a.matchScore ?? 0) > (b.matchScore ?? 0) ? -1 : 1).slice(0, 5);
  const deadlines = [...activeOpps].sort((a, b) => a.daysRemaining - b.daysRemaining).slice(0, 5);

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  })();

  const now = new Date();
  const dayStr = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <motion.div className="space-y-5" variants={containerVariants} initial="hidden" animate="visible">
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {greeting}, {profile?.name ?? "User"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground flex items-center gap-2">
            <CalendarDays className="h-3.5 w-3.5" />
            {dayStr}
            {activeOpps.length > 0 && (
              <>
                <span className="text-muted-foreground/40">·</span>
                <span>{activeOpps.length} active opportunities</span>
              </>
            )}
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/readiness" className="group inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-muted/50 px-4 text-sm font-medium text-muted-foreground transition-all duration-150 hover:bg-accent hover:text-accent-foreground">
            <BarChart3 className="h-4 w-4 transition-transform duration-150 group-hover:scale-110" />
            Report
          </Link>
          <Link href="/opportunities" className="group inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-all duration-150 hover:bg-primary/90">
            <Sparkles className="h-4 w-4 transition-transform duration-150 group-hover:scale-110" />
            Quick Add
          </Link>
        </div>
      </motion.div>

      {/* Loading skeleton */}
      {loading && !profile ? (
        <div className="grid grid-cols-5 gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="glass-card p-3 space-y-2">
              <div className="skeleton h-3 w-16" />
              <div className="skeleton h-6 w-12" />
              <div className="skeleton h-3 w-20" />
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* Metrics Row */}
          <motion.div variants={itemVariants} className="grid grid-cols-5 gap-3">
            <MetricCard label="Active" value={String(activeOpps.length)} delta={urgentOpps > 0 ? `${urgentOpps} urgent` : "All tracked"} trend={urgentOpps > 3 ? "negative" : "neutral"} accent="blue" />
            <MetricCard label="Avg Match" value={`${avgMatch}%`} delta={avgMatch >= 70 ? "Strong pipeline" : avgMatch >= 50 ? "Moderate" : "Needs focus"} trend={avgMatch >= 70 ? "positive" : avgMatch >= 50 ? "neutral" : "negative"} accent="purple" />
            <MetricCard label="Closing Soon" value={String(urgentOpps)} delta={urgentOpps === 1 ? "1 urgent" : `${urgentOpps} urgent`} trend={urgentOpps > 0 ? "negative" : "positive"} accent="red" />
            <MetricCard label="Apply Soon" value={String(soonOpps)} delta={soonOpps === 1 ? "1 upcoming" : `${soonOpps} upcoming`} trend="neutral" accent="yellow" />
            <MetricCard label="Readiness" value={`${profile?.readinessScore ?? 0}%`} delta={`${profile?.learningStreak ?? 0}d streak`} trend={(profile?.readinessScore ?? 0) >= 60 ? "positive" : "neutral"} accent="green" />
          </motion.div>

          {/* Daily Actions + Streak */}
          <div className="grid grid-cols-4 gap-3">
            <motion.div variants={itemVariants} className="col-span-3 glass-card p-3">
              <div className="card-header">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-status-yellow" />
                  <span className="card-title">Daily Actions</span>
                </div>
                {topUrgent.length > 0 && (
                  <span className="tag tag-red">
                    <span className="tag-dot red" />
                    {topUrgent.length} urgent
                  </span>
                )}
              </div>
              {topUrgent.length === 0 ? (
                <div className="flex items-center justify-center py-8 text-sm text-muted-foreground">
                  <div className="text-center">
                    <Award className="mx-auto h-8 w-8 text-muted-foreground/30" />
                    <p className="mt-2">No urgent items. You're on top of things!</p>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2 overflow-x-auto pb-1 snap-x">
                  {topUrgent.map((opp) => (
                    <motion.div
                      key={opp.id}
                      whileHover={{ y: -2 }}
                      className="glass-card flex w-[220px] shrink-0 snap-start flex-col justify-between p-3 hover-lift"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-medium leading-tight line-clamp-2">{opp.title}</span>
                        <span className="tag tag-red shrink-0">
                          {opp.daysRemaining <= 0 ? "Today" : `${opp.daysRemaining}d`}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {opp.company.name} · Match {Math.round(opp.matchScore ?? 0)}%
                      </p>
                      <div className="mt-3 flex gap-2">
                        <Link href="/opportunities" className="flex-1 inline-flex h-7 items-center justify-center rounded-md bg-primary text-xs font-medium text-primary-foreground transition-all duration-150 hover:bg-primary/90">
                          Apply
                        </Link>
                        <Link href={`/companies/${opp.company.slug}`} className="flex-1 inline-flex h-7 items-center justify-center rounded-md border border-border text-xs font-medium text-muted-foreground transition-all duration-150 hover:bg-accent hover:text-accent-foreground">
                          Prep
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Streak Card */}
            <motion.div variants={itemVariants} className="glass-card p-3 flex flex-col items-center justify-center">
              <StreakRing streak={profile?.learningStreak ?? 0} total={profile?.longestStreak ?? 1} />
              <div className="mt-2 text-center">
                <div className="text-sm font-semibold">{profile?.learningStreak ?? 0} day streak</div>
                <div className="text-2xs text-muted-foreground">Best: {profile?.longestStreak ?? 0}d</div>
              </div>
              <div className="mt-3 flex gap-1">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "h-2 w-2 rounded-full transition-all duration-300",
                      i < (profile?.learningStreak ?? 0) % 7
                        ? "bg-status-yellow shadow-sm shadow-status-yellow/30"
                        : "bg-muted"
                    )}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Quadrants */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3">
            {[
              { title: "High Match · Urgent", items: activeOpps.filter((o) => (o.matchScore ?? 0) >= 70 && o.daysRemaining <= 14).slice(0, 3), empty: "No high-match urgent items", accent: "tag-red" },
              { title: "High Match · Prepare", items: activeOpps.filter((o) => (o.matchScore ?? 0) >= 70 && o.daysRemaining > 14).slice(0, 3), empty: "Take your time to prepare", accent: "tag-yellow" },
              { title: "Explore · Urgent", items: activeOpps.filter((o) => (o.matchScore ?? 0) < 70 && o.daysRemaining <= 14).slice(0, 3), empty: "No urgent explore items", accent: "tag-yellow" },
              { title: "Explore · Casual", items: activeOpps.filter((o) => (o.matchScore ?? 0) < 70 && o.daysRemaining > 14).slice(0, 3), empty: "Browse opportunities page", accent: "tag-green" },
            ].map((quadrant) => (
              <div key={quadrant.title} className="glass-card p-3">
                <div className="card-header">
                  <span className="card-title">{quadrant.title}</span>
                  <span className={cn("tag", quadrant.accent)}>
                    {quadrant.items.length} item{quadrant.items.length !== 1 ? "s" : ""}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {quadrant.items.length === 0 ? (
                    <div className="flex items-center gap-3 rounded-md py-4 text-sm text-muted-foreground">
                      <div className="mx-auto text-center">
                        <p>{quadrant.empty}</p>
                      </div>
                    </div>
                  ) : (
                    quadrant.items.map((item) => (
                      <motion.div
                        key={item.id}
                        whileHover={{ x: 3 }}
                        className="flex items-center gap-3 rounded-md p-2 transition-colors hover:bg-accent/50 cursor-pointer"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/15 text-xs font-bold text-primary">
                          {item.company.name.charAt(0)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-medium">{item.title}</div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>{item.company.name}</span>
                            <span className="text-muted-foreground/40">·</span>
                            <span>{Math.round(item.matchScore ?? 0)}% match</span>
                            <span className="text-muted-foreground/40">·</span>
                            <span>{item.daysRemaining <= 0 ? "Today" : `${item.daysRemaining}d`}</span>
                          </div>
                        </div>
                        <Link href="/opportunities" className="inline-flex h-7 shrink-0 items-center justify-center rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground transition-all duration-150 hover:bg-primary/90">
                          Apply
                        </Link>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Bottom Row: Skills + Deadlines */}
          <motion.div variants={itemVariants} className="grid grid-cols-5 gap-3">
            {/* Skills */}
            <div className="col-span-3 glass-card p-3">
              <div className="card-header">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <span className="card-title">Skills in Progress</span>
                </div>
                <Link href="/readiness" className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
                  View all →
                </Link>
              </div>
              {(profile?.skills ?? []).length === 0 ? (
                <div className="flex items-center justify-center py-6 text-sm text-muted-foreground">
                  <div className="text-center">
                    <BookOpen className="mx-auto h-6 w-6 text-muted-foreground/30" />
                    <p className="mt-1">No skills tracked yet.</p>
                    <Link href="/readiness" className="mt-2 inline-flex h-7 items-center gap-1 rounded-md bg-primary/10 px-3 text-xs font-medium text-primary transition-colors hover:bg-primary/20">
                      <Plus className="h-3 w-3" /> Add your first skill
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {(profile?.skills ?? []).slice(0, 6).map((skill, i) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <span className="w-28 truncate text-sm">{skill.name}</span>
                      <span className="w-8 text-right text-xs font-mono font-medium tabular-nums">{skill.proficiency}%</span>
                      <div className="score-bar flex-1">
                        <motion.div
                          className={cn("score-bar-fill", skill.proficiency >= 80 ? "high" : skill.proficiency >= 50 ? "mid" : "low")}
                          initial={{ width: "0%" }}
                          animate={{ width: `${skill.proficiency}%` }}
                          transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                      <span className="w-14 text-right text-2xs text-muted-foreground">→ {skill.targetProficiency ?? 80}%</span>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Deadlines */}
            <div className="col-span-2 glass-card p-3">
              <div className="card-header">
                <div className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-status-red" />
                  <span className="card-title">Upcoming Deadlines</span>
                </div>
                <Link href="/opportunities" className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
                  All →
                </Link>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Role</th>
                    <th>Match</th>
                    <th>Due</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {deadlines.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-6 text-center text-xs text-muted-foreground">
                        <CalendarDays className="mx-auto h-5 w-5 text-muted-foreground/30 mb-1" />
                        No approaching deadlines
                      </td>
                    </tr>
                  ) : (
                    deadlines.map((row) => (
                      <motion.tr
                        key={row.id}
                        whileHover={{ backgroundColor: "hsl(var(--accent))" }}
                        className="cursor-pointer transition-colors"
                      >
                        <td className="text-sm font-medium">{row.title}</td>
                        <td>
                          <div className="flex items-center gap-2">
                            <div className="score-bar w-10">
                              <div className={cn("score-bar-fill", (row.matchScore ?? 0) >= 80 ? "high" : (row.matchScore ?? 0) >= 50 ? "mid" : "low")} style={{ width: `${row.matchScore ?? 0}%` }} />
                            </div>
                            <span className="text-xs font-medium tabular-nums">{Math.round(row.matchScore ?? 0)}%</span>
                          </div>
                        </td>
                        <td className={cn(
                          "tabular-nums font-medium",
                          row.daysRemaining <= 3 ? "text-status-red" : row.daysRemaining <= 7 ? "text-status-yellow" : "text-muted-foreground"
                        )}>
                          {row.daysRemaining <= 0 ? "Today" : `${row.daysRemaining}d`}
                        </td>
                        <td>
                          <span className={cn("tag-dot", row.daysRemaining <= 7 ? "red" : row.daysRemaining <= 21 ? "yellow" : "green")} />
                        </td>
                      </motion.tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Bottom metrics */}
          <motion.div variants={itemVariants} className="grid grid-cols-4 gap-3">
            {[
              { icon: Target, label: "Skills Tracked", value: String(profile?.skills.length ?? 0), desc: `${(profile?.skills ?? []).filter((s) => s.proficiency < (s.targetProficiency ?? 80)).length} in progress`, accent: "text-primary" },
              { icon: Flame, label: "Streak", value: `${profile?.learningStreak ?? 0}d`, desc: `${profile?.dsaProblemsSolved ?? 0} DSA solved`, accent: "text-status-yellow" },
              { icon: Building2, label: "Companies", value: String(activeOpps.filter((o, i, a) => a.findIndex((x) => x.company.id === o.company.id) === i).length), desc: `${profile?.companyCount ?? 0} targets`, accent: "text-status-green" },
              { icon: Award, label: "Readiness", value: `${profile?.readinessScore ?? 0}%`, desc: (profile?.readinessScore ?? 0) >= 70 ? "Well prepared" : (profile?.readinessScore ?? 0) >= 40 ? "Building momentum" : "Getting started", accent: "text-status-blue" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="glass-card p-3 flex items-center gap-3"
              >
                <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted", stat.accent)}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="metric-label">{stat.label}</div>
                  <div className="metric-value mt-0.5">{stat.value}</div>
                  <div className="text-2xs text-muted-foreground mt-0.5">{stat.desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </>
      )}
    </motion.div>
  );
}
