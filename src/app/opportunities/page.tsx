"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, MapPin, Clock, Briefcase, Banknote, Globe, Loader2, Building2 } from "lucide-react";
import { useOpportunityStore, type Opportunity, type OpportunityTrack, type GeographicZone } from "@/store/useOpportunityStore";
import { cn } from "@/lib/utils";

const TRACK_OPTIONS: { value: OpportunityTrack; label: string }[] = [
  { value: "INTERNSHIP", label: "Internship" },
  { value: "GRADUATE_PROGRAM", label: "Graduate" },
  { value: "FELLOWSHIP", label: "Fellowship" },
  { value: "RESEARCH", label: "Research" },
  { value: "STUDENT_AMBASSADOR", label: "Ambassador" },
  { value: "OPEN_SOURCE", label: "Open Source" },
  { value: "HACKATHON", label: "Hackathon" },
  { value: "COMPETITION", label: "Competition" },
  { value: "SCHOLARSHIP", label: "Scholarship" },
];

const REGION_OPTIONS: { value: GeographicZone; label: string }[] = [
  { value: "USA", label: "USA" },
  { value: "JAPAN", label: "Japan" },
  { value: "AUSTRALIA", label: "Australia" },
  { value: "GERMANY", label: "Germany" },
  { value: "SINGAPORE", label: "Singapore" },
  { value: "EUROPE", label: "Europe" },
  { value: "REMOTE", label: "Remote" },
];

const MOCK_OPPORTUNITIES: Opportunity[] = [
  { id: "m1", title: "Software Engineering Intern", slug: "swe-intern-google", track: "INTERNSHIP", domain: "Software Engineering", location: "Mountain View, CA", country: "USA", region: "USA", isRemote: false, visaSponsorship: true, internationalFriendly: true, stipendMin: 8000, stipendMax: 10000, currency: "USD", durationMonths: [3, 6], applicationDeadline: new Date(Date.now() + 45 * 86400000).toISOString(), startDate: new Date(Date.now() + 90 * 86400000).toISOString(), url: "https://careers.google.com", skillsRequired: ["Python", "Java", "Data Structures", "Algorithms", "System Design"], isActive: true, matchScore: 92, closingStatus: "GREEN", daysRemaining: 45, company: { id: "c1", name: "Google", slug: "google", logoUrl: null, industryCategory: "Big Tech" }, applicationStatus: null },
  { id: "m2", title: "AI Research Intern", slug: "ai-research-intern-openai", track: "INTERNSHIP", domain: "Artificial Intelligence", location: "San Francisco, CA", country: "USA", region: "USA", isRemote: false, visaSponsorship: true, internationalFriendly: true, stipendMin: 9000, stipendMax: 12000, currency: "USD", durationMonths: [3, 6], applicationDeadline: new Date(Date.now() + 30 * 86400000).toISOString(), startDate: new Date(Date.now() + 120 * 86400000).toISOString(), url: "https://openai.com/careers", skillsRequired: ["Python", "PyTorch", "Transformers", "NLP", "Computer Vision"], isActive: true, matchScore: 78, closingStatus: "YELLOW", daysRemaining: 30, company: { id: "c2", name: "OpenAI", slug: "openai", logoUrl: null, industryCategory: "AI Research" }, applicationStatus: null },
  { id: "m3", title: "Full Stack Developer Intern", slug: "fullstack-intern-stripe", track: "INTERNSHIP", domain: "Full Stack", location: "Remote", country: "USA", region: "REMOTE", isRemote: true, visaSponsorship: false, internationalFriendly: true, stipendMin: 6000, stipendMax: 8000, currency: "USD", durationMonths: [3], applicationDeadline: new Date(Date.now() + 60 * 86400000).toISOString(), startDate: new Date(Date.now() + 60 * 86400000).toISOString(), url: "https://stripe.com/jobs", skillsRequired: ["TypeScript", "React", "Node.js", "SQL", "GraphQL"], isActive: true, matchScore: 85, closingStatus: "GREEN", daysRemaining: 60, company: { id: "c3", name: "Stripe", slug: "stripe", logoUrl: null, industryCategory: "Fintech" }, applicationStatus: null },
  { id: "m4", title: "Bioinformatics Research Intern", slug: "bioinfo-intern-insitro", track: "RESEARCH", domain: "Bioinformatics", location: "South San Francisco, CA", country: "USA", region: "USA", isRemote: false, visaSponsorship: true, internationalFriendly: true, stipendMin: 5000, stipendMax: 7000, currency: "USD", durationMonths: [6], applicationDeadline: new Date(Date.now() + 20 * 86400000).toISOString(), startDate: new Date(Date.now() + 60 * 86400000).toISOString(), url: "https://insitro.com/careers", skillsRequired: ["Python", "R", "Genomics", "Machine Learning", "Statistics"], isActive: true, matchScore: 65, closingStatus: "RED", daysRemaining: 20, company: { id: "c4", name: "Insitro", slug: "insitro", logoUrl: null, industryCategory: "Biotech" }, applicationStatus: null },
  { id: "m5", title: "Data Science Intern", slug: "ds-intern-meta", track: "INTERNSHIP", domain: "Data Science", location: "Menlo Park, CA", country: "USA", region: "USA", isRemote: false, visaSponsorship: true, internationalFriendly: true, stipendMin: 7500, stipendMax: 9500, currency: "USD", durationMonths: [3], applicationDeadline: new Date(Date.now() + 50 * 86400000).toISOString(), startDate: new Date(Date.now() + 90 * 86400000).toISOString(), url: "https://metacareers.com", skillsRequired: ["Python", "SQL", "Statistics", "Machine Learning", "A/B Testing"], isActive: true, matchScore: 71, closingStatus: "GREEN", daysRemaining: 50, company: { id: "c5", name: "Meta", slug: "meta", logoUrl: null, industryCategory: "Big Tech" }, applicationStatus: "INTERESTED" },
  { id: "m6", title: "Systems Engineering Intern", slug: "systems-intern-apple", track: "INTERNSHIP", domain: "Systems Engineering", location: "Cupertino, CA", country: "USA", region: "USA", isRemote: false, visaSponsorship: true, internationalFriendly: true, stipendMin: 7000, stipendMax: 9000, currency: "USD", durationMonths: [3, 6], applicationDeadline: new Date(Date.now() + 35 * 86400000).toISOString(), startDate: new Date(Date.now() + 80 * 86400000).toISOString(), url: "https://apple.com/jobs", skillsRequired: ["C++", "Swift", "Operating Systems", "Networking", "Hardware"], isActive: true, matchScore: 55, closingStatus: "YELLOW", daysRemaining: 35, company: { id: "c6", name: "Apple", slug: "apple", logoUrl: null, industryCategory: "Big Tech" }, applicationStatus: null },
  { id: "m7", title: "Quantitative Research Intern", slug: "quant-intern-citadel", track: "INTERNSHIP", domain: "Quantitative Finance", location: "Chicago, IL", country: "USA", region: "USA", isRemote: false, visaSponsorship: true, internationalFriendly: true, stipendMin: 12000, stipendMax: 16000, currency: "USD", durationMonths: [3], applicationDeadline: new Date(Date.now() + 15 * 86400000).toISOString(), startDate: new Date(Date.now() + 60 * 86400000).toISOString(), url: "https://citadel.com/careers", skillsRequired: ["Python", "C++", "Statistics", "Machine Learning", "Finance"], isActive: true, matchScore: 45, closingStatus: "RED", daysRemaining: 15, company: { id: "c7", name: "Citadel", slug: "citadel", logoUrl: null, industryCategory: "Finance" }, applicationStatus: null },
  { id: "m8", title: "Computational Biology Intern", slug: "compbio-intern-23andme", track: "RESEARCH", domain: "Computational Biology", location: "Sunnyvale, CA", country: "USA", region: "USA", isRemote: false, visaSponsorship: true, internationalFriendly: true, stipendMin: 5500, stipendMax: 7500, currency: "USD", durationMonths: [3, 6], applicationDeadline: new Date(Date.now() + 70 * 86400000).toISOString(), startDate: new Date(Date.now() + 100 * 86400000).toISOString(), url: "https://23andme.com/careers", skillsRequired: ["Python", "R", "Genetics", "Statistics", "Machine Learning"], isActive: true, matchScore: 60, closingStatus: "GREEN", daysRemaining: 70, company: { id: "c8", name: "23andMe", slug: "23andme", logoUrl: null, industryCategory: "Biotech" }, applicationStatus: null },
  { id: "m9", title: "Frontend Engineering Intern", slug: "frontend-intern-figma", track: "INTERNSHIP", domain: "Frontend", location: "San Francisco, CA", country: "USA", region: "USA", isRemote: false, visaSponsorship: true, internationalFriendly: true, stipendMin: 6500, stipendMax: 8500, currency: "USD", durationMonths: [3], applicationDeadline: new Date(Date.now() + 40 * 86400000).toISOString(), startDate: new Date(Date.now() + 75 * 86400000).toISOString(), url: "https://figma.com/careers", skillsRequired: ["TypeScript", "React", "WebGL", "CSS", "Design Systems"], isActive: true, matchScore: 88, closingStatus: "GREEN", daysRemaining: 40, company: { id: "c9", name: "Figma", slug: "figma", logoUrl: null, industryCategory: "Design Tools" }, applicationStatus: null },
  { id: "m10", title: "ML Platform Intern", slug: "ml-platform-intern-netflix", track: "INTERNSHIP", domain: "Machine Learning", location: "Los Gatos, CA", country: "USA", region: "USA", isRemote: false, visaSponsorship: true, internationalFriendly: true, stipendMin: 8000, stipendMax: 11000, currency: "USD", durationMonths: [3], applicationDeadline: new Date(Date.now() + 55 * 86400000).toISOString(), startDate: new Date(Date.now() + 85 * 86400000).toISOString(), url: "https://netflix.com/careers", skillsRequired: ["Python", "PyTorch", "Kubernetes", "AWS", "MLOps"], isActive: true, matchScore: 73, closingStatus: "YELLOW", daysRemaining: 55, company: { id: "c10", name: "Netflix", slug: "netflix", logoUrl: null, industryCategory: "Big Tech" }, applicationStatus: "APPLIED" },
];

function getCompanyName(opp: Opportunity): string {
  const c = opp.company;
  if (!c) return "Target Company";
  if (typeof c === "string") return c;
  return c.name || "Target Company";
}

function getCompanyInitial(opp: Opportunity): string {
  return getCompanyName(opp).charAt(0);
}

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 30, mass: 0.8 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15, ease: "easeIn" } },
} as const;

function ClosingRiskBadge({ daysRemaining }: { daysRemaining: number }) {
  if (daysRemaining > 21) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-status-green/15 px-2 py-0.5 text-2xs font-medium text-status-green">
        <span className="status-dot green" /> Plenty of time
      </span>
    );
  }
  if (daysRemaining > 7) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-status-yellow/15 px-2 py-0.5 text-2xs font-medium text-status-yellow">
        <span className="status-dot yellow" /> Apply soon
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-status-red/15 px-2 py-0.5 text-2xs font-medium text-status-red">
      <span className="status-dot red" /> Closing today
    </span>
  );
}

export default function OpportunitiesPage() {
  const { opportunities: storeOpportunities, filters, loading, setFilters, clearFilters, fetchOpportunities, activeFilterCount } = useOpportunityStore();
  const [localSearch, setLocalSearch] = React.useState(filters.search);
  const [applyingId, setApplyingId] = React.useState<string | null>(null);
  const [apiFailed, setApiFailed] = React.useState(false);
  const [showMock, setShowMock] = React.useState(false);

  React.useEffect(() => {
    const doFetch = async () => {
      const result = await fetchOpportunities({ limit: 50 });
      if (!result.success && storeOpportunities.length === 0) {
        setApiFailed(true);
      }
    };
    doFetch();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const opportunities = showMock || (apiFailed && storeOpportunities.length === 0)
    ? MOCK_OPPORTUNITIES
    : storeOpportunities;

  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch !== filters.search) {
        setFilters({ search: localSearch });
        fetchOpportunities({ limit: 50, additionalFilters: { search: localSearch } });
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [localSearch, filters.search, setFilters, fetchOpportunities]);

  const toggleTrack = (track: OpportunityTrack) => {
    const next = filters.tracks.includes(track) ? filters.tracks.filter((t) => t !== track) : [...filters.tracks, track];
    setFilters({ tracks: next });
    fetchOpportunities({ limit: 50, additionalFilters: { tracks: next } });
  };

  const toggleRegion = (region: GeographicZone) => {
    const next = filters.regions.includes(region) ? filters.regions.filter((r) => r !== region) : [...filters.regions, region];
    setFilters({ regions: next });
    fetchOpportunities({ limit: 50, additionalFilters: { regions: next } });
  };

  const toggleVisa = () => {
    const next = filters.visaSponsorship === true ? null : true;
    setFilters({ visaSponsorship: next });
    fetchOpportunities({ limit: 50, additionalFilters: { visaSponsorship: next } });
  };

  const handleApply = async (opp: Opportunity) => {
    window.open(opp.url, "_blank", "noopener,noreferrer");
    if (opp.applicationStatus !== null) return;
    setApplyingId(opp.id);
    try {
      await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ opportunityId: opp.id, status: "INTERESTED" }),
      });
      if (!showMock) await fetchOpportunities({ limit: 50 });
    } catch (err) {
      console.error(err);
    } finally {
      setApplyingId(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Opportunities</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {loading && !showMock ? "Loading..." : `${opportunities.length} active matches`}
            {showMock && <span className="ml-2 text-2xs text-status-yellow">(mock data)</span>}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {apiFailed && !showMock && (
            <button onClick={() => setShowMock(true)} className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-status-yellow/30 bg-status-yellow/10 px-3 text-xs font-medium text-status-yellow transition-colors hover:bg-status-yellow/20">
              Load Demo Data
            </button>
          )}
          <button onClick={clearFilters} className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-medium text-muted-foreground transition-colors duration-fast hover:bg-accent hover:text-accent-foreground">
            <SlidersHorizontal className="h-3.5 w-3.5" /> Clear filters
            {activeFilterCount() > 0 && <span className="ml-1 rounded-full bg-primary/20 px-1.5 py-0.5 text-2xs text-primary">{activeFilterCount()}</span>}
          </button>
        </div>
      </div>

      <div className="glass-card space-y-3 p-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={localSearch} onChange={(e) => setLocalSearch(e.target.value)} placeholder="Search by title, company, or keyword..." className="h-10 w-full rounded-lg border border-border bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-2xs font-medium uppercase tracking-wider text-muted-foreground">Track</span>
          {TRACK_OPTIONS.map((opt) => (
            <button key={opt.value} onClick={() => toggleTrack(opt.value)} className={cn("rounded-full border px-2.5 py-1 text-xs font-medium transition-colors duration-fast", filters.tracks.includes(opt.value) ? "border-primary/30 bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-accent hover:text-accent-foreground")}>
              {opt.label}
            </button>
          ))}
          <span className="ml-2 text-2xs font-medium uppercase tracking-wider text-muted-foreground">Region</span>
          {REGION_OPTIONS.map((opt) => (
            <button key={opt.value} onClick={() => toggleRegion(opt.value)} className={cn("rounded-full border px-2.5 py-1 text-xs font-medium transition-colors duration-fast", filters.regions.includes(opt.value) ? "border-primary/30 bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-accent hover:text-accent-foreground")}>
              {opt.label}
            </button>
          ))}
          <button onClick={toggleVisa} className={cn("rounded-full border px-2.5 py-1 text-xs font-medium transition-colors duration-fast", filters.visaSponsorship === true ? "border-status-green/30 bg-status-green/10 text-status-green" : "border-border text-muted-foreground hover:bg-accent hover:text-accent-foreground")}>
            <Globe className="mr-1 inline-block h-3 w-3" /> Visa Sponsorship
          </button>
        </div>
      </div>

      {loading && opportunities.length === 0 && !showMock && (
        <div className="grid grid-cols-1 gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton-card flex items-center gap-4">
              <div className="skeleton h-10 w-10 rounded-lg" />
              <div className="flex-1 space-y-2"><div className="skeleton h-4 w-48" /><div className="skeleton h-3 w-32" /></div>
              <div className="skeleton h-8 w-20 rounded-md" />
            </div>
          ))}
        </div>
      )}

      {!loading && opportunities.length === 0 && !showMock && (
        <div className="empty-state">
          <Briefcase className="empty-state-icon" />
          <div className="empty-state-title">No opportunities found</div>
          <div className="empty-state-description">Try adjusting your filters, or load demo data to see how the board works.</div>
          <div className="mt-3 flex gap-2">
            <button onClick={clearFilters} className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors duration-fast hover:bg-primary/90">Reset Filters</button>
            <button onClick={() => setShowMock(true)} className="inline-flex h-9 items-center rounded-lg border border-border px-4 text-sm font-medium text-muted-foreground transition-colors duration-fast hover:bg-accent hover:text-accent-foreground">Load Demo Data</button>
          </div>
        </div>
      )}

      {opportunities.length > 0 && (
        <motion.div className="space-y-2" initial="hidden" animate="visible">
          <AnimatePresence mode="popLayout">
            {opportunities.map((opp) => {
              const companyName = getCompanyName(opp);
              const companyInitial = getCompanyInitial(opp);
              return (
                <motion.div key={opp.id} layout variants={cardVariants} exit="exit" className="glass-card flex items-center gap-4 p-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-sm font-semibold text-primary">
                    {companyInitial}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-medium">{opp.title}</span>
                      <ClosingRiskBadge daysRemaining={opp.daysRemaining} />
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Building2 className="h-3 w-3" />{companyName}</span>
                      <span className="rounded bg-muted px-1.5 py-0.5 text-2xs font-medium uppercase tracking-wide">{opp.track.replace(/_/g, " ")}</span>
                      {opp.domain && <span>{opp.domain}</span>}
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{opp.location ?? opp.region}</span>
                      {opp.visaSponsorship && <span className="flex items-center gap-1 text-status-green"><Globe className="h-3 w-3" />Visa</span>}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-5">
                    {opp.matchScore !== null && (
                      <div className="flex flex-col items-end">
                        <div className="flex items-center gap-1.5">
                          <div className="score-bar w-12"><div className={cn("score-bar-fill", opp.matchScore >= 80 ? "high" : opp.matchScore >= 50 ? "mid" : "low")} style={{ width: `${opp.matchScore}%` }} /></div>
                          <span className="w-8 text-right text-xs font-medium tabular-nums">{Math.round(opp.matchScore)}%</span>
                        </div>
                      </div>
                    )}
                    {opp.stipendMax !== null && (
                      <div className="flex flex-col items-end">
                        <span className="flex items-center gap-1 text-xs text-muted-foreground"><Banknote className="h-3 w-3" />{opp.stipendMin && opp.stipendMax ? `${opp.currency === "USD" ? "$" : opp.currency === "EUR" ? "€" : "$"}${opp.stipendMin >= 1000 ? `${(opp.stipendMin / 1000).toFixed(0)}k` : opp.stipendMin} – ${opp.currency === "USD" ? "$" : opp.currency === "EUR" ? "€" : "$"}${opp.stipendMax >= 1000 ? `${(opp.stipendMax / 1000).toFixed(0)}k` : opp.stipendMax}` : opp.stipendMax ? `Up to ${opp.currency === "USD" ? "$" : "$"}${opp.stipendMax >= 1000 ? `${(opp.stipendMax / 1000).toFixed(0)}k` : opp.stipendMax}` : ""}</span>
                      </div>
                    )}
                    <div className="flex flex-col items-end">
                      <span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3 w-3" />{opp.daysRemaining <= 0 ? "Today" : opp.daysRemaining === 1 ? "1 day" : `${opp.daysRemaining} days`}</span>
                    </div>
                    <a
                      href={opp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.preventDefault();
                        handleApply(opp);
                      }}
                      className="inline-flex h-8 items-center rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground transition-colors duration-fast hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {applyingId === opp.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : opp.applicationStatus === null ? "Apply" : opp.applicationStatus === "INTERESTED" ? "Interested" : opp.applicationStatus === "APPLIED" ? "Applied" : opp.applicationStatus === "OFFER" ? "Offer" : "View"}
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
