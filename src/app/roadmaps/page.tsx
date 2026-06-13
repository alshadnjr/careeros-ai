"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Map, Sparkles, ChevronRight, Loader2, BookOpen, Target, Clock, ArrowUpRight, TrendingUp, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface RoadmapItem {
  id: string;
  title: string;
  domain: string;
  targetRole: string | null;
  progress: number;
  skillCount: number;
  estimatedTotalHours: number;
  skills: { name: string; current: number; target: number; gap: number }[];
}

export default function RoadmapsPage() {
  const [roadmaps, setRoadmaps] = React.useState<RoadmapItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [generating, setGenerating] = React.useState(false);

  const fetchRoadmaps = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/roadmaps");
      const json = await res.json();
      if (json.success) setRoadmaps(json.data.roadmaps ?? []);
    } catch { setRoadmaps([]); } finally { setLoading(false); }
  }, []);

  React.useEffect(() => { fetchRoadmaps(); }, [fetchRoadmaps]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Learning Roadmaps</h1>
          <p className="mt-0.5 text-sm text-muted-foreground flex items-center gap-2">
            <Map className="h-3.5 w-3.5" />
            {roadmaps.length > 0 ? `${roadmaps.length} roadmaps generated from your skills` : "AI-generated personalized learning paths"}
          </p>
        </div>
        <button
          onClick={() => { setGenerating(true); fetchRoadmaps().finally(() => setGenerating(false)); }}
          disabled={generating}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-all duration-150 hover:bg-primary/90 disabled:opacity-50"
        >
          {generating ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} {generating ? "Generating..." : "Generate New"}
        </button>
      </div>

      {roadmaps.length === 0 ? (
        <div className="glass-card flex items-center justify-center py-16">
          <div className="text-center max-w-sm">
            <Map className="mx-auto h-10 w-10 text-muted-foreground/30" />
            <h2 className="mt-3 text-lg font-semibold">No roadmaps yet</h2>
            <p className="mt-1 text-sm text-muted-foreground">Add skills to your profile and we'll generate personalized learning roadmaps to close your skill gaps.</p>
            <button onClick={() => fetchRoadmaps()} className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90">
              <Sparkles className="h-4 w-4" /> Generate from Skills
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-3">
            <div className="card-header">
              <span className="card-title">Your Roadmaps</span>
              <span className="tag tag-primary">{roadmaps.length} active</span>
            </div>
            {roadmaps.map((rm, i) => (
              <motion.div
                key={rm.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass-card border-l-2 border-l-primary p-4 hover-lift"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-base font-semibold">{rm.title}</span>
                      <span className={rm.progress > 0 ? "tag tag-green" : "tag tag-default"}>Not started</span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Target className="h-3 w-3" />{rm.domain}</span>
                      <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" />{rm.skillCount} skills</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />~{rm.estimatedTotalHours}h</span>
                    </div>
                    {rm.skills.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {rm.skills.slice(0, 4).map((s) => (
                          <div key={s.name} className="flex items-center gap-3">
                            <span className="w-24 truncate text-xs">{s.name}</span>
                            <div className="score-bar flex-1">
                              <div className="score-bar-fill low" style={{ width: `${(s.current / s.target) * 100}%` }} />
                            </div>
                            <span className="text-2xs text-muted-foreground tabular-nums">{s.current}% → {s.target}%</span>
                          </div>
                        ))}
                        {rm.skills.length > 4 && (
                          <div className="text-2xs text-muted-foreground">+{rm.skills.length - 4} more skills</div>
                        )}
                      </div>
                    )}
                  </div>
                  <Link href="/readiness" className="ml-3 inline-flex h-8 items-center gap-1 rounded-lg bg-primary/10 px-3 text-xs font-medium text-primary transition-colors hover:bg-primary/20 shrink-0">
                    Start <ChevronRight className="h-3 w-3" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="h-4 w-4 text-primary" />
              <span className="card-title">Skill Summary</span>
            </div>
            <div className="space-y-3">
              {roadmaps.flatMap((rm) => rm.skills).slice(0, 8).map((s) => (
                <div key={s.name} className="flex items-center justify-between">
                  <span className="text-xs truncate flex-1">{s.name}</span>
                  <div className="flex items-center gap-2">
                    <div className="score-bar w-16">
                      <div className="score-bar-fill low" style={{ width: `${(s.current / s.target) * 100}%` }} />
                    </div>
                    <span className="text-2xs text-muted-foreground tabular-nums w-10 text-right">-{s.gap}%</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-border">
              <Link href="/readiness" className="flex w-full items-center justify-between text-xs text-primary">
                <span>View detailed report</span>
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {roadmaps.length > 0 && (
        <Link href="/settings" className="glass-card p-4 flex items-center gap-3 cursor-pointer hover-lift">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium">Generate custom roadmap</div>
            <div className="text-xs text-muted-foreground">Based on your target roles and skill gaps</div>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </Link>
      )}
    </motion.div>
  );
}
