"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Users, Search, UserPlus, Loader2, MessageCircle, ArrowUpRight, Star, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface NetworkPerson {
  id: string;
  name: string;
  title: string | null;
  company: { name: string; slug: string } | null;
  connectionType: string;
  referralStatus: string;
  isStarred: boolean;
  lastContactedAt: string | null;
  linkedinUrl: string | null;
  email: string | null;
}

export default function NetworkPage() {
  const [connections, setConnections] = React.useState<NetworkPerson[]>([]);
  const [suggested, setSuggested] = React.useState<NetworkPerson[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch("/api/network")
      .then((r) => r.json())
      .then((json) => {
        if (json.success) {
          setConnections(json.data.connections ?? []);
          setSuggested(json.data.suggested ?? []);
        }
      })
      .catch(() => { setConnections([]); setSuggested([]); })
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Network</h1>
          <p className="mt-0.5 text-sm text-muted-foreground flex items-center gap-2">
            <Users className="h-3.5 w-3.5" />
            {connections.length} connection{connections.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/companies" className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-muted/50 px-3 text-sm font-medium text-muted-foreground transition-all duration-150 hover:bg-accent hover:text-accent-foreground">
            <Search className="h-4 w-4" /> Find People
          </Link>
          <Link href="/opportunities" className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-all duration-150 hover:bg-primary/90">
            <UserPlus className="h-4 w-4" /> Add Connection
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Connections", value: String(connections.length), desc: connections.length > 0 ? `${connections.filter((c) => c.isStarred).length} starred` : "Start building your network" },
          { label: "Referrals", value: String(connections.filter((c) => c.referralStatus === "PROVIDED").length), desc: connections.filter((c) => c.referralStatus === "REQUESTED").length > 0 ? `${connections.filter((c) => c.referralStatus === "REQUESTED").length} pending` : "Ask for referrals" },
          { label: "Companies", value: String(new Set(connections.map((c) => c.company?.slug).filter(Boolean)).size), desc: connections.length > 0 ? "Across your network" : "Connect with company insiders" },
        ].map((stat) => (
          <div key={stat.label} className="glass-card p-3">
            <div className="metric-label">{stat.label}</div>
            <div className="metric-value mt-1">{stat.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{stat.desc}</div>
          </div>
        ))}
      </div>

      {suggested.length > 0 && (
        <div className="glass-card p-4">
          <div className="card-header">
            <span className="card-title">People You May Know</span>
            <span className="tag tag-blue">Based on your targets</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-3">
            {suggested.map((person) => (
              <div key={person.id} className="glass-card p-3 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                  {person.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-medium truncate">{person.name}</span>
                    {person.isStarred && <Star className="h-3 w-3 fill-status-yellow text-status-yellow shrink-0" />}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">{person.title}</div>
                  {person.company && (
                    <div className="flex items-center gap-1 text-2xs text-muted-foreground mt-0.5">
                      <Briefcase className="h-2.5 w-2.5" />
                      <span>{person.company.name}</span>
                    </div>
                  )}
                  <div className="mt-2 flex gap-1.5">
                    {person.linkedinUrl ? (
                      <a href={person.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex h-7 items-center justify-center rounded-md bg-primary/10 text-2xs font-medium text-primary transition-colors hover:bg-primary/20">
                        Connect
                      </a>
                    ) : (
                      <span className="flex-1 inline-flex h-7 items-center justify-center rounded-md bg-muted text-2xs font-medium text-muted-foreground">
                        No link
                      </span>
                    )}
                    <a href={`mailto:${person.email ?? ""}`} className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-accent">
                      <MessageCircle className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {connections.length > 0 && (
        <div className="glass-card p-4">
          <div className="card-header">
            <span className="card-title">All Connections</span>
          </div>
          <div className="space-y-1">
            {connections.map((person) => (
              <div key={person.id} className="flex items-center justify-between rounded-lg p-2.5 hover:bg-accent/50 transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold text-muted-foreground">
                    {person.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-medium truncate">{person.name}</span>
                      {person.isStarred && <Star className="h-3 w-3 fill-status-yellow text-status-yellow shrink-0" />}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      {person.title && <span className="truncate">{person.title}</span>}
                      {person.company && <span className="text-muted-foreground/60">@{person.company.name}</span>}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={cn("tag", person.referralStatus === "PROVIDED" ? "tag-green" : person.referralStatus === "REQUESTED" ? "tag-yellow" : "tag-default")}>
                    {person.referralStatus === "PROVIDED" ? "Referral" : person.referralStatus === "REQUESTED" ? "Pending" : (person.connectionType ?? "").toLowerCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {connections.length === 0 && suggested.length === 0 && (
        <a href="https://www.linkedin.com/mynetwork/" target="_blank" rel="noopener noreferrer" className="glass-card p-4 flex items-center gap-3 cursor-pointer hover-lift">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A66C2]/15">
            <div className="flex h-5 w-5 items-center justify-center rounded bg-[#0A66C2] text-2xs font-bold text-white">in</div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium">Import from LinkedIn</div>
            <div className="text-xs text-muted-foreground">Sync your professional network to discover opportunities</div>
          </div>
          <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
        </a>
      )}
    </motion.div>
  );
}
