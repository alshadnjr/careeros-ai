"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Command, ArrowRight, LayoutDashboard, Briefcase, FileText, Radar, Building2, Loader2, Sparkles, Target, BarChart3, Map, Bot } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCommandPaletteStore, PAGES, type CommandPaletteResult } from "@/store/useCommandPaletteStore";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ElementType> = {
  LayoutDashboard,
  Briefcase,
  FileText,
  Radar,
  Building2,
  Target,
  BarChart3,
  Map,
  Bot,
};

function ResultIcon({ result }: { result: CommandPaletteResult }) {
  if (result.type === "page") {
    const Icon = ICON_MAP[result.item.icon] ?? Search;
    return <Icon className="h-4 w-4" />;
  }
  if (result.type === "opportunity") {
    return <Briefcase className="h-4 w-4" />;
  }
  return <Building2 className="h-4 w-4" />;
}

async function searchOpps(query: string): Promise<CommandPaletteResult[]> {
  if (!query.trim()) return [];
  try {
    const res = await fetch(`/api/opportunities?search=${encodeURIComponent(query)}&limit=5&sortBy=matchScore&sortOrder=desc`);
    const json = await res.json();
    if (!json.success) return [];
    return (json.data.opportunities ?? []).map((opp: { id: string; title: string; company: { name: string }; slug: string }) => ({
      type: "opportunity" as const,
      item: { id: opp.id, title: opp.title, companyName: opp.company.name, href: `/opportunities/${opp.slug}` },
    }));
  } catch {
    return [];
  }
}

async function searchCos(query: string): Promise<CommandPaletteResult[]> {
  if (!query.trim()) return [];
  try {
    const res = await fetch(`/api/companies?search=${encodeURIComponent(query)}&limit=5`);
    const json = await res.json();
    if (!json.success) return [];
    return (json.data.companies ?? []).map((c: { id: string; name: string; slug: string }) => ({
      type: "company" as const,
      item: { id: c.id, name: c.name, slug: c.slug, href: `/companies/${c.slug}` },
    }));
  } catch {
    return [];
  }
}

function searchPages(query: string): CommandPaletteResult[] {
  if (!query.trim()) return PAGES.map((p) => ({ type: "page" as const, item: p }));
  const lower = query.toLowerCase();
  return PAGES.filter((p) => p.title.toLowerCase().includes(lower) || p.description.toLowerCase().includes(lower))
    .map((p) => ({ type: "page" as const, item: p }));
}

export function CommandPalette() {
  const router = useRouter();
  const { open, query, searchState, selectedIndex, results, totalCount, setOpen, toggle, setQuery, setSelectedIndex, setResults, setSearchState, setTotalCount } = useCommandPaletteStore();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const listRef = React.useRef<HTMLDivElement>(null);
  const itemRefMap = React.useRef<Record<number, HTMLButtonElement | null>>({});
  const debounceRef = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const idxCounter = React.useRef(0);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        toggle();
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [toggle]);

  React.useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  React.useEffect(() => {
    const el = itemRefMap.current[selectedIndex];
    el?.scrollIntoView({ block: "nearest" });
  }, [selectedIndex]);

  React.useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!open) return;
    const pageResults = searchPages(query);
    if (!query.trim()) {
      setResults(pageResults);
      setSearchState("results_ready");
      setTotalCount(pageResults.length);
      return;
    }
    setSearchState("searching_all");
    debounceRef.current = setTimeout(async () => {
      const [oppResults, companyResults] = await Promise.all([searchOpps(query), searchCos(query)]);
      const combined = [...pageResults, ...oppResults, ...companyResults];
      setResults(combined);
      setSearchState("results_ready");
      setTotalCount(combined.length);
    }, 200);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [query, open, setResults, setSearchState, setTotalCount]);

  const handleSelect = React.useCallback((result: CommandPaletteResult) => {
    setOpen(false);
    router.push(result.type === "page" ? result.item.href : result.item.href);
  }, [router, setOpen]);

  const handleKeyDown = React.useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setSelectedIndex(Math.min(selectedIndex + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSelectedIndex(Math.max(selectedIndex - 1, 0)); }
    else if (e.key === "Enter" && results[selectedIndex]) { e.preventDefault(); handleSelect(results[selectedIndex]); }
  }, [selectedIndex, results, setOpen, setSelectedIndex, handleSelect]);

  const grouped = React.useMemo(() => {
    const groups: { label: string; results: CommandPaletteResult[] }[] = [];
    const pages = results.filter((r) => r.type === "page");
    const opportunities = results.filter((r) => r.type === "opportunity");
    const companies = results.filter((r) => r.type === "company");
    if (pages.length) groups.push({ label: "Pages", results: pages });
    if (opportunities.length) groups.push({ label: "Opportunities", results: opportunities });
    if (companies.length) groups.push({ label: "Companies", results: companies });
    return groups;
  }, [results]);

  let gi = -1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <motion.div
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-background shadow-2xl"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: "spring", stiffness: 400, damping: 35, mass: 0.8 }}
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search pages, opportunities, companies..."
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <div className="flex items-center gap-1 rounded border border-border px-1.5 py-0.5">
                <Command className="h-3 w-3 text-muted-foreground" />
                <span className="text-2xs font-medium text-muted-foreground">K</span>
              </div>
            </div>

            <div ref={listRef} className="max-h-[60vh] overflow-y-auto p-2">
              {searchState === "searching_all" && (
                <div className="flex items-center justify-center gap-2 py-12">
                  <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Searching...</span>
                </div>
              )}
              {searchState === "results_ready" && results.length === 0 && (
                <div className="py-12 text-center">
                  <p className="text-sm text-muted-foreground">No results found for &ldquo;{query}&rdquo;</p>
                  <p className="mt-1 text-2xs text-muted-foreground/60">Try a different search term</p>
                </div>
              )}
              {searchState === "results_ready" && results.length > 0 && (
                <div className="space-y-3">
                  {grouped.map((group) => (
                    <div key={group.label}>
                      <div className="px-2 py-1 text-2xs font-medium uppercase tracking-wider text-muted-foreground">{group.label}</div>
                      {group.results.map((result) => {
                        gi++;
                        const idx = gi;
                        return (
                          <button
                            key={`${result.type}-${result.type === "page" ? result.item.id : result.item.id}`}
                            ref={(el) => {
                              if (el) itemRefMap.current[idx] = el;
                              else delete itemRefMap.current[idx];
                            }}
                            onClick={() => handleSelect(result)}
                            onMouseEnter={() => setSelectedIndex(idx)}
                            className={cn(
                              "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors duration-fast",
                              idx === selectedIndex ? "bg-accent text-accent-foreground" : "text-foreground hover:bg-accent/50"
                            )}
                          >
                            <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-md", idx === selectedIndex ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground")}>
                              <ResultIcon result={result} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="truncate font-medium">
                                {result.type === "page" ? result.item.title : result.type === "opportunity" ? result.item.title : result.item.name}
                              </div>
                              <div className="truncate text-xs text-muted-foreground">
                                {result.type === "page" ? (result.item as { description: string }).description : result.type === "opportunity" ? (result.item as { companyName: string }).companyName : (result.item as { slug: string }).slug}
                              </div>
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground/40" />
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-4 border-t border-border px-4 py-2">
              <div className="flex items-center gap-3 text-2xs text-muted-foreground">
                <span><kbd className="rounded border border-border bg-muted px-1 py-0.5 text-2xs font-medium">↑↓</kbd> Navigate</span>
                <span><kbd className="rounded border border-border bg-muted px-1 py-0.5 text-2xs font-medium">↵</kbd> Open</span>
                <span><kbd className="rounded border border-border bg-muted px-1 py-0.5 text-2xs font-medium">Esc</kbd> Close</span>
              </div>
              {totalCount > 0 && <div className="ml-auto text-2xs text-muted-foreground/60">{totalCount} result{totalCount !== 1 ? "s" : ""}</div>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
