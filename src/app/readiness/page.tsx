"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { TrendingUp, BookOpen, Target, Code, ArrowUpRight, Sparkles, Building2, CheckCircle2, AlertTriangle, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const INTERNSHIP_REQUIREMENTS = [
  { skill: "Python", weight: 0.20, description: "Core language for most technical internships" },
  { skill: "Data Structures & Algorithms", weight: 0.20, description: "Essential for technical interviews" },
  { skill: "System Design", weight: 0.10, description: "Architecture and scalability basics" },
  { skill: "SQL", weight: 0.12, description: "Database querying and data manipulation" },
  { skill: "React / Frontend", weight: 0.08, description: "Modern web framework experience" },
  { skill: "Machine Learning", weight: 0.10, description: "AI/ML model understanding" },
  { skill: "Cloud (AWS/GCP)", weight: 0.08, description: "Cloud platform fundamentals" },
  { skill: "Git / Version Control", weight: 0.07, description: "Collaborative development workflows" },
  { skill: "Communication", weight: 0.05, description: "Technical writing and presentations" },
];

export default function ReadinessPage() {
  const [profile, setProfile] = React.useState<{
    name: string; readinessScore: number;
    skills: { name: string; proficiency: number; targetProficiency: number | null; category: string | null }[];
    dsaProblemsSolved: number; projectCount: number;
  } | null>(null);

  React.useEffect(() => {
    fetch("/api/user/profile")
      .then((r) => r.json())
      .then((res) => {
        if (res.success && res.data) {
          const d = res.data;
          setProfile({
            name: d.name ?? "User",
            readinessScore: d.readinessScore ?? 0,
            skills: (d.skills ?? []).slice(0, 20),
            dsaProblemsSolved: d.dsaProblemsSolved ?? 0,
            projectCount: (d.activeRoadmaps ?? []).filter((r: { isCompleted?: boolean }) => r.isCompleted).length ?? 0,
          });
        }
      })
      .catch(() => { setProfile(null); });
  }, []);

  const matches = React.useMemo(() => {
    if (!profile) return [];
    const skillMap = new Map(profile.skills.map((s) => [s.name.toLowerCase(), s.proficiency]));
    const totalWeight = INTERNSHIP_REQUIREMENTS.reduce((s, r) => s + r.weight, 0);

    return INTERNSHIP_REQUIREMENTS.map((req) => {
      const found = [...skillMap.entries()].find(([name]) =>
        name.includes(req.skill.toLowerCase()) || req.skill.toLowerCase().includes(name)
      );
      const proficiency = found ? found[1] : 0;
      const gap = Math.max(0, 80 - proficiency);
      const weighted = (proficiency / 100) * (req.weight / totalWeight);
      return { ...req, proficiency, gap, weighted, isMet: proficiency >= 70 };
    });
  }, [profile]);

  const internshipScore = React.useMemo(() => {
    if (matches.length === 0) return 0;
    return Math.round(matches.reduce((s, m) => s + (m.proficiency * m.weight), 0));
  }, [matches]);

  const metCount = matches.filter((m) => m.isMet).length;
  const totalCount = matches.length;

  if (!profile) {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div><h1 className="text-2xl font-semibold tracking-tight">Internship Match</h1></div>
        </div>
        <div className="glass-card p-6 flex items-center justify-center h-48"><div className="skeleton h-8 w-48 rounded" /></div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Internship Match</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            How your skills align with technical internship requirements
          </p>
        </div>
        <Link href="/roadmaps" className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors duration-fast hover:bg-primary/90">
          <Sparkles className="h-4 w-4" /> Close Gaps
        </Link>
      </div>

      {/* Score card */}
      <div className="grid grid-cols-4 gap-3">
        <div className="glass-card p-4 col-span-1 flex flex-col items-center justify-center">
          <div className="relative flex items-center justify-center">
            <svg width="100" height="100" className="progress-ring">
              <circle className="progress-ring-bg" cx="50" cy="50" r="42" />
              <circle
                className="progress-ring-circle"
                cx="50" cy="50" r="42"
                stroke={internshipScore >= 70 ? "hsl(var(--status-green))" : internshipScore >= 40 ? "hsl(var(--status-yellow))" : "hsl(var(--status-red))"}
                strokeDasharray={2 * Math.PI * 42}
                strokeDashoffset={2 * Math.PI * 42 * (1 - internshipScore / 100)}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-xl font-bold tabular-nums">{internshipScore}%</span>
          </div>
          <div className="mt-2 text-xs text-muted-foreground text-center">
            Internship Readiness
          </div>
        </div>
        <div className="col-span-3 grid grid-cols-3 gap-3">
          <div className="glass-card p-3">
            <div className="metric-label">Skills Met</div>
            <div className="flex items-center gap-2 mt-1">
              <CheckCircle2 className="h-4 w-4 text-status-green" />
              <div className="metric-value">{metCount}/{totalCount}</div>
            </div>
            <div className="text-2xs text-muted-foreground mt-1">Requirements satisfied</div>
          </div>
          <div className="glass-card p-3">
            <div className="metric-label">Skill Gaps</div>
            <div className="flex items-center gap-2 mt-1">
              <AlertTriangle className="h-4 w-4 text-status-yellow" />
              <div className="metric-value">{totalCount - metCount}</div>
            </div>
            <div className="text-2xs text-muted-foreground mt-1">Need improvement</div>
          </div>
          <div className="glass-card p-3">
            <div className="metric-label">DSA Progress</div>
            <div className="flex items-center gap-2 mt-1">
              <BarChart3 className="h-4 w-4 text-primary" />
              <div className="metric-value">{profile.dsaProblemsSolved}/150</div>
            </div>
            <div className="text-2xs text-muted-foreground mt-1">Problems solved</div>
          </div>
        </div>
      </div>

      {/* Match matrix */}
      <div className="glass-card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Target className="h-4 w-4 text-primary" />
          <span className="card-title">Skills vs Internship Requirements</span>
        </div>
        <div className="space-y-3">
          {matches.map((req, i) => (
            <motion.div
              key={req.skill}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-sm font-medium truncate">{req.skill}</span>
                  <span className="text-2xs text-muted-foreground hidden sm:inline">{req.description}</span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <div className="score-bar w-16">
                      <div
                        className={cn("score-bar-fill", req.proficiency >= 70 ? "high" : req.proficiency >= 40 ? "mid" : "low")}
                        style={{ width: `${req.proficiency}%` }}
                      />
                    </div>
                    <span className={cn(
                      "text-xs font-medium tabular-nums w-8 text-right",
                      req.isMet ? "text-status-green" : "text-status-red"
                    )}>
                      {req.proficiency}%
                    </span>
                  </div>
                  <span className={cn(
                    "rounded px-1.5 py-0.5 text-2xs font-medium",
                    req.isMet ? "bg-status-green/15 text-status-green" :
                    req.gap > 30 ? "bg-status-red/15 text-status-red" :
                    "bg-status-yellow/15 text-status-yellow"
                  )}>
                    {req.isMet ? "Met" : `-${req.gap}%`}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recommended actions */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: BookOpen, label: "Close Skill Gaps", desc: `${totalCount - metCount} skills need focus`, color: "text-status-yellow", href: "/roadmaps" },
          { icon: Code, label: "Practice DSA", desc: `${150 - profile.dsaProblemsSolved} more problems to target`, color: "text-status-blue", href: "/opportunities" },
          { icon: Building2, label: "Browse Internships", desc: "Find roles matching your skills", color: "text-status-green", href: "/companies" },
        ].map((cta) => (
          <Link key={cta.label} href={cta.href} className="glass-card p-3 flex items-center gap-3 hover-lift">
            <cta.icon className={cn("h-5 w-5 shrink-0", cta.color)} />
            <div className="min-w-0">
              <div className="text-sm font-medium">{cta.label}</div>
              <div className="text-2xs text-muted-foreground">{cta.desc}</div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 ml-auto text-muted-foreground" />
          </Link>
        ))}
      </div>
    </div>
  );
}
