"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Award, Flame, Target, Loader2, Star, Zap, Trophy, Lock, Code, Users, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ElementType> = { Star, Zap, Flame, Trophy, Target, Award, Code, Users, Briefcase };

interface Badge {
  name: string;
  description: string;
  earned: boolean;
  progress?: number;
  threshold?: number;
  category: string;
}

export default function AchievementsPage() {
  const [badges, setBadges] = React.useState<Badge[]>([]);
  const [streak, setStreak] = React.useState(0);
  const [longestStreak, setLongestStreak] = React.useState(0);
  const [earned, setEarned] = React.useState(0);
  const [total, setTotal] = React.useState(0);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch("/api/achievements")
      .then((r) => r.json())
      .then((json) => {
        if (json.success) {
          setBadges(json.data.badges ?? []);
          setEarned(json.data.earned ?? 0);
          setTotal(json.data.total);
          setStreak(json.data.streak);
          setLongestStreak(json.data.longestStreak);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const maxStreak = Math.max(streak, longestStreak, 1);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Achievements</h1>
          <p className="mt-0.5 text-sm text-muted-foreground flex items-center gap-2">
            <Award className="h-3.5 w-3.5" />
            {earned} / {total} badges earned
          </p>
        </div>
      </div>

      <div className="glass-card p-4 flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-status-yellow/15">
          <Flame className={cn("h-7 w-7", streak > 0 ? "text-status-yellow" : "text-muted-foreground/40")} />
        </div>
        <div className="flex-1">
          <div className="text-sm font-medium">Learning Streak</div>
          <div className="metric-value">{streak} <span className="text-sm font-normal text-muted-foreground">/ {longestStreak} best</span></div>
          <div className="text-xs text-muted-foreground mt-0.5">{streak > 0 ? "Keep going!" : "Practice daily to build your streak"}</div>
        </div>
        <div className="flex gap-1">
          {Array.from({ length: 7 }).map((_, i) => {
            const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];
            const filled = i < Math.min(streak, 7);
            return (
              <div
                key={i}
                className={cn(
                  "h-8 w-8 rounded-lg border flex items-center justify-center text-2xs font-medium transition-all duration-300",
                  filled
                    ? "border-status-yellow/30 bg-status-yellow/15 text-status-yellow"
                    : "border-border text-muted-foreground/30"
                )}
              >
                {dayLabels[i]}
              </div>
            );
          })}
        </div>
      </div>

      {badges.length === 0 ? (
        <div className="glass-card flex items-center justify-center py-16">
          <div className="text-center">
            <Award className="mx-auto h-10 w-10 text-muted-foreground/30" />
            <p className="mt-2 text-sm text-muted-foreground">No achievements yet.</p>
            <p className="text-xs text-muted-foreground/60">Complete actions to earn badges</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {badges.map((badge, i) => {
            const Icon = ICON_MAP[badge.category] ?? Award;
            const progress = badge.progress ?? 0;
            const threshold = badge.threshold ?? 1;
            const pct = Math.round((progress / threshold) * 100);
            return (
              <motion.div
                key={badge.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className={cn("glass-card p-3", !badge.earned && "opacity-60 hover:opacity-80")}
              >
                <div className="flex items-start gap-3">
                  <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", badge.earned ? "bg-status-yellow/15" : "bg-muted")}>
                    {badge.earned ? <Icon className="h-5 w-5 text-status-yellow" /> : <Lock className="h-4 w-4 text-muted-foreground" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium">{badge.name}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{badge.description}</div>
                    {!badge.earned && threshold > 1 && (
                      <div className="mt-2 flex items-center gap-2">
                        <div className="score-bar flex-1">
                          <div className="score-bar-fill mid" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-2xs text-muted-foreground tabular-nums">{progress}/{threshold}</span>
                      </div>
                    )}
                  </div>
                  {badge.earned && <span className="tag tag-green shrink-0">Earned</span>}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
