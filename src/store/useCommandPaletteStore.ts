import { create } from "zustand";

export type CommandPalettePage = {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: string;
};

export type CommandPaletteResult =
  | { type: "page"; item: CommandPalettePage }
  | { type: "opportunity"; item: { id: string; title: string; companyName: string; href: string } }
  | { type: "company"; item: { id: string; name: string; slug: string; href: string } };

type SearchState =
  | "idle"
  | "searching_pages"
  | "searching_opportunities"
  | "searching_companies"
  | "searching_all"
  | "results_ready"
  | "navigating";

interface CommandPaletteStore {
  open: boolean;
  query: string;
  searchState: SearchState;
  selectedIndex: number;

  results: CommandPaletteResult[];
  totalCount: number;

  setOpen: (open: boolean) => void;
  toggle: () => void;
  setQuery: (query: string) => void;
  setSelectedIndex: (index: number) => void;
  setResults: (results: CommandPaletteResult[]) => void;
  setSearchState: (state: SearchState) => void;
  setTotalCount: (count: number) => void;
  reset: () => void;
}

export const PAGES: CommandPalettePage[] = [
  { id: "dashboard", title: "Dashboard", description: "Overview of your career activity", href: "/dashboard", icon: "LayoutDashboard" },
  { id: "opportunities", title: "Opportunities", description: "Browse internships, jobs, and programs", href: "/opportunities", icon: "Briefcase" },
  { id: "applications", title: "Applications", description: "Track your application pipeline", href: "/applications", icon: "FileText" },
  { id: "companies", title: "Companies", description: "Browse tracked companies and opportunities", href: "/companies", icon: "Building2" },
  { id: "resumes", title: "Resumes", description: "Upload and manage your resumes", href: "/resumes", icon: "FileText" },
  { id: "roadmaps", title: "Roadmaps", description: "Learning roadmaps from skill gaps", href: "/roadmaps", icon: "Map" },
  { id: "network", title: "Network", description: "Manage your professional connections", href: "/network", icon: "Users" },
  { id: "achievements", title: "Achievements", description: "Badges and milestones", href: "/achievements", icon: "Award" },
  { id: "coach", title: "AI Coach", description: "Career advice and interview prep", href: "/coach", icon: "Bot" },
  { id: "readiness", title: "Readiness", description: "Skill gaps and career readiness score", href: "/readiness", icon: "Radar" },
  { id: "settings", title: "Settings", description: "Manage your account and preferences", href: "/settings", icon: "Settings" },
];

export const useCommandPaletteStore = create<CommandPaletteStore>()((set) => ({
  open: false,
  query: "",
  searchState: "idle",
  selectedIndex: 0,
  results: [],
  totalCount: 0,

  setOpen: (open) => set({ open, query: "", results: [], totalCount: 0, selectedIndex: 0, searchState: open ? "idle" : "idle" }),

  toggle: () => set((s) => ({ open: !s.open, query: "", results: [], totalCount: 0, selectedIndex: 0, searchState: s.open ? "idle" : "idle" })),

  setQuery: (query) => set({ query, selectedIndex: 0 }),

  setSelectedIndex: (index) => set({ selectedIndex: index }),

  setResults: (results) => set({ results }),

  setSearchState: (searchState) => set({ searchState }),

  setTotalCount: (count) => set({ totalCount: count }),

  reset: () => set({ query: "", results: [], totalCount: 0, selectedIndex: 0, searchState: "idle" }),
}));
