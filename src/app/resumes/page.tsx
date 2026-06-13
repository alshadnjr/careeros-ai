"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText, Upload, Loader2, Trash2, Download, Eye, CheckCircle2, AlertCircle,
  ArrowUpFromLine, Target, ArrowUpRight, Sparkles, Building2, Search, Brain,
  GraduationCap, Lightbulb, XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface ResumeFile {
  name: string; url: string; size: number; createdAt: string;
}

interface ParsedResume {
  extractedKeywords: string[];
  missingSkills: string[];
  category: string;
}

interface MatchResult {
  id: string; title: string; company: string; companySlug: string;
  domain: string | null; url: string; skillsRequired: string[];
  matchedSkills: string[]; strongMatchCount: number; coverage: number; matchScore: number;
}

export default function ResumesPage() {
  const [resumes, setResumes] = React.useState<ResumeFile[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [uploading, setUploading] = React.useState(false);
  const [dragOver, setDragOver] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [analyzing, setAnalyzing] = React.useState<string | null>(null);
  const [parsing, setParsing] = React.useState<Record<string, number>>({});
  const [parsedData, setParsedData] = React.useState<Record<string, ParsedResume>>({});
  const [matches, setMatches] = React.useState<Record<string, MatchResult[]>>({});

  const showError = (msg: string) => { setError(msg); setTimeout(() => setError(null), 4000); };

  const fetchResumes = React.useCallback(async () => {
    try {
      const res = await fetch("/api/resume");
      const json = await res.json();
      if (json.success) setResumes(json.data.resumes ?? []);
    } catch { setResumes([]); }
  }, []);

  React.useEffect(() => { fetchResumes().finally(() => setLoading(false)); }, [fetchResumes]);

  const simulateParsing = async (resumeName: string) => {
    setParsing((p) => ({ ...p, [resumeName]: 0 }));
    for (let pct = 0; pct <= 100; pct += 5) {
      await new Promise((r) => setTimeout(r, 40));
      setParsing((p) => ({ ...p, [resumeName]: Math.min(pct, 100) }));
    }
    try {
      const res = await fetch("/api/resumes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeName }),
      });
      const json = await res.json();
      if (json.success) {
        setParsedData((d) => ({ ...d, [resumeName]: json.data }));
      }
    } catch { showError("Failed to parse resume"); }
    setParsing((p) => { const c = { ...p }; delete c[resumeName]; return c; });
  };

  const handleUpload = async (file: File) => {
    if (file.size > 10 * 1024 * 1024) { showError("File must be under 10MB"); return; }
    if (!["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"].includes(file.type)) {
      showError("File must be PDF, DOC, or DOCX"); return;
    }
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/resume/upload", { method: "POST", body: formData });
      const json = await res.json();
      if (json.success) {
        await fetchResumes();
        simulateParsing(file.name);
      } else showError(json.error?.message ?? "Upload failed");
    } catch { showError("Network error during upload"); }
    setUploading(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleUpload(file);
  };

  const handleDelete = async (name: string) => {
    try {
      const res = await fetch(`/api/resume?name=${encodeURIComponent(name)}`, { method: "DELETE" });
      const json = await res.json();
      if (json.success) {
        await fetchResumes();
        setMatches((m) => { const c = { ...m }; delete c[name]; return c; });
        setParsedData((d) => { const c = { ...d }; delete c[name]; return c; });
      } else showError(json.error?.message ?? "Delete failed");
    } catch { showError("Network error during delete"); }
  };

  const handleAnalyze = async (resumeName: string) => {
    setAnalyzing(resumeName);
    try {
      const res = await fetch("/api/resume/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeName }),
      });
      const json = await res.json();
      if (json.success) setMatches((m) => ({ ...m, [resumeName]: json.data.matches }));
      else showError(json.error?.message ?? "Analysis failed");
    } catch { showError("Network error during analysis"); }
    setAnalyzing(null);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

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
          <h1 className="text-2xl font-semibold tracking-tight">Resumes</h1>
          <p className="mt-0.5 text-sm text-muted-foreground flex items-center gap-2">
            <FileText className="h-3.5 w-3.5" />
            {resumes.length} resume{resumes.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {error && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 rounded-lg bg-status-red/10 px-3 py-2 text-sm text-status-red">
          <AlertCircle className="h-4 w-4 shrink-0" /> {error}
        </motion.div>
      )}

      {/* Upload zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => document.getElementById("resume-upload-input")?.click()}
        className={cn(
          "glass-card relative cursor-pointer transition-all duration-200 border-2 border-dashed",
          dragOver ? "border-primary/50 bg-primary/5 scale-[1.01]" : "border-border hover:bg-accent/50"
        )}
      >
        <div className="flex flex-col items-center justify-center py-10 gap-3">
          <div className={cn(
            "flex h-14 w-14 items-center justify-center rounded-2xl bg-muted transition-all duration-200",
            dragOver && "bg-primary/15 scale-110"
          )}>
            <ArrowUpFromLine className={cn("h-6 w-6 text-muted-foreground transition-colors", dragOver && "text-primary")} />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium">
              {dragOver ? "Drop your file here" : "Drop your resume here"}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              PDF, DOC, or DOCX up to 10MB — we'll parse keywords and match against internships
            </p>
          </div>
          {uploading && (
            <div className="flex items-center gap-2 text-sm text-primary">
              <Loader2 className="h-4 w-4 animate-spin" /> Uploading...
            </div>
          )}
        </div>
        <input
          id="resume-upload-input"
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleUpload(file);
            e.target.value = "";
          }}
          className="hidden"
        />
      </div>

      {/* Resume list */}
      <AnimatePresence mode="popLayout">
        {resumes.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-center py-10"
          >
            <div className="text-center">
              <FileText className="mx-auto h-8 w-8 text-muted-foreground/30" />
              <p className="mt-2 text-sm text-muted-foreground">No resumes uploaded yet.</p>
              <p className="text-xs text-muted-foreground/60">Drop your PDF above to get started</p>
            </div>
          </motion.div>
        ) : (
          <div className="space-y-3">
            {resumes.map((r, i) => (
              <motion.div
                key={r.name}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card overflow-hidden"
              >
                <div className="flex items-center justify-between p-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate max-w-[300px]">{r.name}</div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{formatSize(r.size)}</span>
                        <span className="text-muted-foreground/40">·</span>
                        <span>{new Date(r.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                        <span className="tag tag-green"><CheckCircle2 className="h-3 w-3" /> Uploaded</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => handleAnalyze(r.name)}
                      disabled={analyzing === r.name}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-primary/10 px-3 text-xs font-medium text-primary transition-colors hover:bg-primary/20 disabled:opacity-50"
                    >
                      {analyzing === r.name ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Search className="h-3.5 w-3.5" />}
                      {analyzing === r.name ? "Matching..." : "Match Internships"}
                    </button>
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"><Eye className="h-4 w-4" /></a>
                    <a href={r.url} download className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"><Download className="h-4 w-4" /></a>
                    <button onClick={() => handleDelete(r.name)} className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-status-red/10 hover:text-status-red"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>

                {/* Parsing progress */}
                <AnimatePresence>
                  {parsing[r.name] !== undefined && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-border px-3 py-3"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Brain className="h-4 w-4 text-primary animate-pulse" />
                          <span className="font-medium">Parsing resume...</span>
                        </div>
                        <span className="text-xs tabular-nums text-muted-foreground">{parsing[r.name]}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-primary"
                          initial={{ width: "0%" }}
                          animate={{ width: `${parsing[r.name]}%` }}
                          transition={{ duration: 0.15, ease: "easeOut" }}
                        />
                      </div>
                      <div className="mt-2 flex gap-1 text-2xs text-muted-foreground">
                        <span className={cn("transition-opacity", parsing[r.name] < 30 ? "opacity-100" : "opacity-40")}>Reading file</span>
                        <span className="text-muted-foreground/40">·</span>
                        <span className={cn("transition-opacity", parsing[r.name] >= 30 && parsing[r.name] < 70 ? "opacity-100" : "opacity-40")}>Extracting keywords</span>
                        <span className="text-muted-foreground/40">·</span>
                        <span className={cn("transition-opacity", parsing[r.name] >= 70 ? "opacity-100" : "opacity-40")}>Analyzing gaps</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Extracted Keywords & Missing Skills */}
                <AnimatePresence>
                  {parsedData[r.name] && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-border"
                    >
                      <div className="grid grid-cols-2 gap-0">
                        {/* Extracted Keywords */}
                        <div className="p-3 border-r border-border">
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="h-4 w-4 text-status-yellow" />
                            <span className="text-xs font-medium">Extracted Keywords</span>
                            <span className="tag tag-default text-2xs">{parsedData[r.name].extractedKeywords.length}</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {parsedData[r.name].extractedKeywords.map((kw) => (
                              <span key={kw} className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-2 py-1 text-2xs font-medium text-primary">
                                <CheckCircle2 className="h-3 w-3" /> {kw}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Missing Skills */}
                        <div className="p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <GraduationCap className="h-4 w-4 text-status-red" />
                            <span className="text-xs font-medium">Missing Skills</span>
                            <span className="tag tag-red text-2xs">{parsedData[r.name].missingSkills.length}</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {parsedData[r.name].missingSkills.map((sk) => (
                              <span key={sk} className="inline-flex items-center gap-1 rounded-md bg-status-red/10 px-2 py-1 text-2xs font-medium text-status-red">
                                <XCircle className="h-3 w-3" /> {sk}
                              </span>
                            ))}
                          </div>
                          <Link
                            href="/roadmaps"
                            className="mt-2 inline-flex h-7 items-center gap-1 rounded-md bg-primary/10 px-2.5 text-2xs font-medium text-primary transition-colors hover:bg-primary/20"
                          >
                            <Sparkles className="h-3 w-3" /> Create Roadmap
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Match results */}
                <AnimatePresence>
                  {matches[r.name] && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-border"
                    >
                      <div className="p-3 space-y-2">
                        <div className="flex items-center gap-2">
                          <Target className="h-4 w-4 text-primary" />
                          <span className="text-xs font-medium">Internship Matches ({matches[r.name].length})</span>
                          <span className="text-2xs text-muted-foreground">Based on {matches[r.name][0]?.matchedSkills.length ?? 0} matching skills</span>
                        </div>
                        <div className="grid gap-2">
                          {matches[r.name].slice(0, 5).map((m) => (
                            <a
                              key={m.id}
                              href={m.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-3 rounded-lg bg-muted/30 p-2.5 hover:bg-muted/50 transition-colors"
                            >
                              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-xs font-bold text-primary">
                                {m.company.charAt(0)}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium truncate">{m.title}</span>
                                  <span className="tag tag-green shrink-0">{m.coverage}% match</span>
                                </div>
                                <div className="text-xs text-muted-foreground flex items-center gap-2">
                                  <Building2 className="h-3 w-3" />{m.company}
                                  {m.domain && <><span className="text-muted-foreground/40">·</span>{m.domain}</>}
                                </div>
                                {m.matchedSkills.length > 0 && (
                                  <div className="flex flex-wrap gap-1 mt-1">
                                    {m.matchedSkills.map((sk) => (
                                      <span key={sk} className="rounded bg-primary/10 px-1.5 py-0.5 text-2xs text-primary">{sk}</span>
                                    ))}
                                  </div>
                                )}
                              </div>
                              <ArrowUpRight className="h-4 w-4 text-muted-foreground shrink-0" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
