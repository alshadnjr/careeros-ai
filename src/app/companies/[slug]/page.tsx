"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Building2, Globe, MapPin, Loader2, Briefcase, CalendarDays, ArrowUpRight,
  ExternalLink, ChevronRight, Target,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface CompanyDetail {
  name: string;
  slug: string;
  description: string | null;
  website: string | null;
  logoUrl: string | null;
  industryCategory: string | null;
  sector: string | null;
  headquarters: string | null;
  opportunities: { id: string; title: string; slug: string; track: string; daysRemaining: number; matchScore?: number | null; url: string }[];
}

export default function CompanyDetailPage() {
  const params = useParams();
  const [company, setCompany] = React.useState<CompanyDetail | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (!params.slug) return;
    fetch(`/api/companies/${params.slug}`)
      .then((r) => r.json())
      .then((json) => { if (json.success) setCompany(json.data); })
      .catch(() => { setCompany(null); })
      .finally(() => setLoading(false));
  }, [params.slug]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!company) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="text-center">
          <Building2 className="mx-auto h-12 w-12 text-muted-foreground/30" />
          <h2 className="mt-4 text-lg font-semibold">Company not found</h2>
          <p className="mt-1 text-sm text-muted-foreground">This company doesn't exist or has been removed.</p>
          <Link href="/companies" className="mt-4 inline-flex h-9 items-center gap-1 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            Back to Companies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-2xl font-bold text-primary">
          {company.name.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight">{company.name}</h1>
            {company.website && (
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-7 items-center gap-1 rounded-lg border border-border px-2.5 text-2xs font-medium text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground"
              >
                <ExternalLink className="h-3 w-3" /> Website
              </a>
            )}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            {company.industryCategory && (
              <span className="tag tag-primary">{company.industryCategory}</span>
            )}
            {company.sector && (
              <span className="tag tag-default">{company.sector}</span>
            )}
            {company.headquarters && (
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {company.headquarters}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Open Positions", value: String(company.opportunities.length), icon: Briefcase, color: "text-status-blue" },
          { label: "Active Listings", value: String(company.opportunities.filter(o => o.daysRemaining > 0).length), icon: Target, color: "text-status-green" },
          { label: "Closing Soon", value: String(company.opportunities.filter(o => o.daysRemaining <= 7).length), icon: CalendarDays, color: "text-status-red" },
          { label: "Avg Match", value: company.opportunities.length > 0
            ? `${Math.round(company.opportunities.reduce((s, o) => s + (o.matchScore ?? 0), 0) / company.opportunities.length)}%`
            : "—",
            icon: ArrowUpRight, color: "text-status-yellow",
          },
        ].map((stat) => (
          <div key={stat.label} className="glass-card p-3">
            <div className="metric-label">{stat.label}</div>
            <div className="flex items-center gap-2 mt-1">
              <stat.icon className={cn("h-4 w-4", stat.color)} />
              <div className="metric-value">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Description */}
      {company.description && (
        <div className="glass-card p-4">
          <p className="text-sm leading-relaxed text-muted-foreground">{company.description}</p>
        </div>
      )}

      {/* Opportunities */}
      <div>
        <div className="card-header">
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-primary" />
            <span className="card-title">Opportunities ({company.opportunities.length})</span>
          </div>
        </div>
        {company.opportunities.length === 0 ? (
          <div className="glass-card flex items-center justify-center py-10">
            <div className="text-center">
              <Briefcase className="mx-auto h-8 w-8 text-muted-foreground/30" />
              <p className="mt-2 text-sm text-muted-foreground">No opportunities listed yet.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            {company.opportunities.map((opp, i) => (
              <motion.div
                key={opp.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="glass-card flex items-center justify-between p-3 hover-lift"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{opp.title}</span>
                    <span className="tag tag-default capitalize">{opp.track.replace(/_/g, " ")}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                    {opp.matchScore !== null && (
                      <span>{opp.matchScore}% match</span>
                    )}
                    <span className={cn(
                      "flex items-center gap-1",
                      opp.daysRemaining <= 7 ? "text-status-red" : opp.daysRemaining <= 21 ? "text-status-yellow" : "text-muted-foreground"
                    )}>
                      <CalendarDays className="h-3 w-3" />
                      {opp.daysRemaining <= 0 ? "Closing today" : `${opp.daysRemaining}d remaining`}
                    </span>
                  </div>
                </div>
                <a
                  href={opp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-3 inline-flex h-8 items-center gap-1 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground transition-all duration-150 hover:bg-primary/90"
                >
                  Apply <ExternalLink className="h-3 w-3" />
                </a>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
