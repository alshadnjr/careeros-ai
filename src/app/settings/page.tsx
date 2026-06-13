"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Settings, Bell, Shield, Palette, CreditCard, Users, Loader2, ChevronRight, Moon, Sun, Globe, Mail, Sparkles, GraduationCap, CalendarDays, Code, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

interface UserProfile {
  name: string;
  email: string;
  university: string | null;
  major: string | null;
  graduationYear: number | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  targetDomains: string[];
  subscriptionTier: string;
  dsaProblemsSolved: number;
  learningStreak: number;
}

export default function SettingsPage() {
  const [loading, setLoading] = React.useState(true);
  const [profile, setProfile] = React.useState<UserProfile | null>(null);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    fetch("/api/user/profile")
      .then((r) => r.json())
      .then((res) => {
        if (res.success && res.data) {
          const d = res.data;
          setProfile({
            name: d.name ?? "User",
            email: d.email ?? "",
            university: d.university ?? null,
            major: d.major ?? null,
            graduationYear: d.graduationYear ?? null,
            githubUrl: d.githubUrl ?? null,
            linkedinUrl: d.linkedinUrl ?? null,
            targetDomains: d.targetDomains ?? [],
            subscriptionTier: d.subscriptionTier ?? "FREE",
            dsaProblemsSolved: d.dsaProblemsSolved ?? 0,
            learningStreak: d.learningStreak ?? 0,
          });
        }
      })
      .catch(() => { setProfile(null); })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="space-y-3">
          <div className="glass-card p-4 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 text-2xl font-bold text-primary">
              {profile?.name?.split(" ").map((n) => n[0]).join("") ?? "U"}
            </div>
            <div className="mt-3 text-lg font-semibold">{profile?.name ?? "User"}</div>
            <div className="text-sm text-muted-foreground">{profile?.email}</div>
            <div className="mt-2">
              <span className={cn("tag", profile?.subscriptionTier === "PRO" ? "tag-primary" : "tag-default")}>
                {profile?.subscriptionTier === "PRO" ? <Sparkles className="h-3 w-3" /> : null}
                {profile?.subscriptionTier ?? "FREE"}
              </span>
            </div>
            <div className="mt-4 space-y-1.5 text-left text-xs text-muted-foreground">
              {profile?.university && <div className="flex items-center gap-2"><GraduationCap className="h-3.5 w-3.5" />{profile.university}{profile.major ? ` · ${profile.major}` : ""}</div>}
              {profile?.graduationYear && <div className="flex items-center gap-2"><CalendarDays className="h-3.5 w-3.5" />Class of {profile.graduationYear}</div>}
              <div className="flex items-center gap-2"><Code className="h-3.5 w-3.5" />{profile?.dsaProblemsSolved ?? 0} DSA solved</div>
            </div>
          </div>

          <div className="glass-card p-2">
            {[
              { icon: User, label: "Personal Information", id: "profile" },
              { icon: Globe, label: "Target Preferences", id: "targets" },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" })}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <item.icon className="h-4 w-4" />
                <span className="flex-1 text-left">{item.label}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="glass-card p-4">
            <div className="card-header">
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4 text-primary" />
                <span className="card-title">Appearance</span>
              </div>
            </div>
            {mounted && (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setTheme("dark")}
                  className={cn("flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all duration-150", theme === "dark" ? "border-primary/30 bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-accent")}
                ><Moon className="h-4 w-4" /> Dark</button>
                <button
                  onClick={() => setTheme("light")}
                  className={cn("flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all duration-150", theme === "light" ? "border-primary/30 bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-accent")}
                ><Sun className="h-4 w-4" /> Light</button>
              </div>
            )}
          </div>

          <div id="profile" className="glass-card p-4">
            <div className="card-header">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                <span className="card-title">Profile</span>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { icon: Mail, label: "Email", value: profile?.email },
                { icon: GraduationCap, label: "University", value: profile?.university ?? "Not set" },
                { icon: CalendarDays, label: "Graduation", value: profile?.graduationYear ? `Class of ${profile.graduationYear}` : "Not set" },
                { icon: Globe, label: "Target Domains", value: (profile?.targetDomains ?? []).join(", ") || "Not set" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-lg bg-muted/30 p-3">
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium">{item.label}</div>
                      <div className="text-xs text-muted-foreground">{item.value ?? "—"}</div>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-4">
            <div className="card-header">
              <span className="card-title">Connections</span>
            </div>
            <div className="space-y-2">
              {[
                { icon: () => <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>, label: "GitHub", value: profile?.githubUrl ?? "Not connected", color: "text-foreground", url: profile?.githubUrl },
                { icon: () => <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>, label: "LinkedIn", value: profile?.linkedinUrl ?? "Not connected", color: "text-[#0A66C2]", url: profile?.linkedinUrl },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-lg bg-muted/30 p-3">
                  <div className="flex items-center gap-3">
                    <item.icon />
                    <div>
                      <div className="text-sm font-medium">{item.label}</div>
                      <div className="text-xs text-muted-foreground truncate max-w-[300px]">{item.value}</div>
                    </div>
                  </div>
                  {item.url ? (
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">Open</a>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-4">
            <div className="card-header">
              <span className="card-title">Keyboard Shortcuts</span>
            </div>
            <div className="space-y-2">
              {[
                { keys: ["⌘", "K"], desc: "Open command palette" },
                { keys: ["⌘", "D"], desc: "Go to Dashboard" },
                { keys: ["⌘", "A"], desc: "Go to Applications" },
                { keys: ["⌘", "O"], desc: "Go to Opportunities" },
                { keys: ["⌘", "C"], desc: "Go to Companies" },
                { keys: ["⌘", "R"], desc: "Go to Resumes" },
                { keys: ["⌘", "N"], desc: "Go to Network" },
                { keys: ["⌘", "H"], desc: "Go to Coach" },
                { keys: ["⌘", ","], desc: "Open Settings" },
                { keys: ["Esc"], desc: "Close dialog / Cancel" },
              ].map((shortcut) => (
                <div key={shortcut.desc} className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{shortcut.desc}</span>
                  <div className="flex items-center gap-1">
                    {shortcut.keys.map((k) => <kbd key={k}>{k}</kbd>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
