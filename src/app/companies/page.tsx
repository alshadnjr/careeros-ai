"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Building2, Loader2, MapPin, Briefcase, Globe, Search, TrendingUp, ArrowUpRight, Target, Send, CheckCircle2, Star, Clock } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface Company {
  id: string; name: string; slug: string; logoUrl: string | null;
  industryCategory: string | null; sector: string | null; headquarters: string | null;
  _count: { opportunities: number };
}

interface Application {
  id: string; opportunity: { title: string; company: { name: string; slug: string } };
  status: string; updatedAt: string;
}

const STAGES = [
  { key: "INTERESTED", label: "To Apply", icon: Target, color: "text-status-blue", border: "border-t-blue-500" },
  { key: "APPLIED", label: "Applied", icon: Send, color: "text-status-cyan", border: "border-t-cyan-500" },
  { key: "TECHNICAL_INTERVIEW", label: "Interviewing", icon: Clock, color: "text-status-orange", border: "border-t-orange-500" },
  { key: "OFFER", label: "Offer", icon: Star, color: "text-status-green", border: "border-t-green-500" },
];

export default function CompaniesPage() {
  const [companies, setCompanies] = React.useState<Company[]>([]);
  const [applications, setApplications] = React.useState<Application[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState("");

  React.useEffect(() => {
    Promise.all([
      fetch("/api/companies").then((r) => r.json()),
      fetch("/api/applications").then((r) => r.json()),
    ])
      .then(([cRes, aRes]) => {
        if (cRes.success) setCompanies(cRes.data.companies ?? cRes.data ?? []);
        if (aRes.success) setApplications(aRes.data?.applications ?? aRes.data ?? []);
      })
      .catch(() => { setCompanies([]); setApplications([]); })
      .finally(() => setLoading(false));
  }, []);

  const grouped = React.useMemo(() => {
    const g: Record<string, Application[]> = { INTERESTED: [], APPLIED: [], TECHNICAL_INTERVIEW: [], OFFER: [] };
    applications.forEach((a) => {
      if (g[a.status]) g[a.status].push(a);
    });
    return g;
  }, [applications]);

  const filteredCompanies = React.useMemo(
    () => companies.filter((c) => c.name.toLowerCase().includes(search.toLowerCase())),
    [companies, search]
  );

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
          <h1 className="text-2xl font-semibold tracking-tight">Internship Board</h1>
          <p className="mt-0.5 text-sm text-muted-foreground flex items-center gap-2">
            <Target className="h-3.5 w-3.5" />
            {companies.length} target companies · {applications.length} applications
          </p>
        </div>
      </div>

      {/* Pipeline board */}
      <div className="grid grid-cols-4 gap-3">
        {STAGES.map((stage) => {
          const items = grouped[stage.key] ?? [];
          return (
            <div key={stage.key} className={cn("glass-card border-t-2 overflow-hidden", stage.border)}>
              <div className="flex items-center justify-between p-3 border-b border-border">
                <div className="flex items-center gap-2">
                  <stage.icon className={cn("h-4 w-4", stage.color)} />
                  <span className="text-sm font-medium">{stage.label}</span>
                </div>
                <span className={cn("tag", items.length > 0 ? "tag-primary" : "tag-default")}>{items.length}</span>
              </div>
              <div className="p-2 space-y-1.5 min-h-[200px]">
                {items.length === 0 ? (
                  <div className="flex items-center justify-center py-8 text-xs text-muted-foreground">
                    <div className="text-center">
                      <stage.icon className={cn("mx-auto h-5 w-5 mb-1 opacity-30", stage.color)} />
                      <p>No {stage.label.toLowerCase()}</p>
                    </div>
                  </div>
                ) : (
                  items.map((app) => (
                    <div key={app.id} className="rounded-lg bg-muted/30 p-2.5 hover:bg-muted/50 transition-colors">
                      <div className="text-sm font-medium truncate">{app.opportunity?.title ?? app.id}</div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                        <Building2 className="h-3 w-3" />
                        <span className="truncate">{app.opportunity?.company?.name ?? "Company"}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search target companies..."
          className="h-10 w-full rounded-lg border border-border bg-muted/50 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30"
        />
      </div>

      {/* Company grid */}
      {filteredCompanies.length === 0 ? (
        <div className="flex items-center justify-center py-16">
          <div className="text-center">
            <Building2 className="mx-auto h-10 w-10 text-muted-foreground/30" />
            <p className="mt-2 text-sm text-muted-foreground">
              {search ? "No companies match your search" : "No companies yet"}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {filteredCompanies.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <Link
                href={`/companies/${c.slug}`}
                className="glass-card flex items-center gap-3 p-3 hover-lift group"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-lg font-bold text-primary">
                  {c.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <span className="truncate text-sm font-medium group-hover:text-primary transition-colors block">{c.name}</span>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                    <span>{c.industryCategory ?? c.sector ?? "General"}</span>
                    {(c._count?.opportunities ?? 0) > 0 && (
                        <>
                          <span className="text-muted-foreground/40">·</span>
                          <span className="tag tag-green shrink-0"><Briefcase className="h-3 w-3" />{c._count?.opportunities}</span>
                        </>
                      )}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground/40 transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-primary" />
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
