import { create } from "zustand";

// ── Type Definitions ──

export type GeographicZone =
  | "USA"
  | "JAPAN"
  | "AUSTRALIA"
  | "GERMANY"
  | "SINGAPORE"
  | "EUROPE"
  | "REMOTE";

export type OpportunityTrack =
  | "INTERNSHIP"
  | "GRADUATE_PROGRAM"
  | "FELLOWSHIP"
  | "RESEARCH"
  | "STUDENT_AMBASSADOR"
  | "HACKATHON"
  | "COMPETITION"
  | "SCHOLARSHIP"
  | "OPEN_SOURCE";

export type ClosingStatus = "GREEN" | "YELLOW" | "RED";

export type ApplicationStatus =
  | "INTERESTED"
  | "APPLIED"
  | "RESUME_SCREENING"
  | "ONLINE_ASSESSMENT"
  | "TECHNICAL_INTERVIEW"
  | "HR_INTERVIEW"
  | "FINAL_ROUND"
  | "OFFER"
  | "REJECTED"
  | "WITHDRAWN";

export interface CompanySummary {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  industryCategory: string | null;
}

export interface Opportunity {
  id: string;
  title: string;
  slug: string;
  track: OpportunityTrack;
  domain: string | null;
  location: string | null;
  country: string | null;
  region: GeographicZone;
  isRemote: boolean;
  visaSponsorship: boolean;
  internationalFriendly: boolean;
  stipendMin: number | null;
  stipendMax: number | null;
  currency: string | null;
  durationMonths: number[];
  applicationDeadline: string;
  startDate: string | null;
  url: string;
  skillsRequired: string[];
  isActive: boolean;
  matchScore: number | null;
  closingStatus: ClosingStatus;
  daysRemaining: number;
  company: CompanySummary;
  applicationStatus: ApplicationStatus | null;
}

export interface OpportunityFilters {
  search: string;
  tracks: OpportunityTrack[];
  domains: string[];
  regions: GeographicZone[];
  visaSponsorship: boolean | null;
  internationalFriendly: boolean | null;
  closingStatuses: ClosingStatus[];
  matchScoreRange: [number, number];
  daysRemainingRange: [number, number];
  durationMonths: number[];
  companyIds: string[];
  sortBy: "matchScore" | "applicationDeadline" | "stipendMax" | "daysRemaining" | "createdAt";
  sortOrder: "asc" | "desc";
}

export const DEFAULT_FILTERS: OpportunityFilters = {
  search: "",
  tracks: [],
  domains: [],
  regions: [],
  visaSponsorship: null,
  internationalFriendly: null,
  closingStatuses: [],
  matchScoreRange: [0, 100],
  daysRemainingRange: [0, 365],
  durationMonths: [],
  companyIds: [],
  sortBy: "matchScore",
  sortOrder: "desc",
};

// ── Store Interface ──

interface OpportunityStore {
  opportunities: Opportunity[];
  filters: OpportunityFilters;
  activeOpportunity: Opportunity | null;
  loading: boolean;

  setFilters: (filters: Partial<OpportunityFilters>) => void;
  clearFilters: () => void;
  setActiveOpportunity: (opportunity: Opportunity | null) => void;
  setLoading: (loading: boolean) => void;

  fetchOpportunities: (params?: {
    page?: number;
    limit?: number;
    additionalFilters?: Partial<OpportunityFilters>;
  }) => Promise<{ success: boolean }>;

  activeFilterCount: () => number;
}

// ── Store Implementation ──

export const useOpportunityStore = create<OpportunityStore>()((set, get) => ({
  opportunities: [],
  filters: { ...DEFAULT_FILTERS },
  activeOpportunity: null,
  loading: false,

  setFilters: (partial) => {
    set((state) => ({
      filters: { ...state.filters, ...partial },
    }));
  },

  clearFilters: () => {
    set({ filters: { ...DEFAULT_FILTERS } });
  },

  setActiveOpportunity: (opportunity) => {
    set({ activeOpportunity: opportunity });
  },

  setLoading: (loading) => {
    set({ loading });
  },

  fetchOpportunities: async (params) => {
    const state = get();
    const filters = params?.additionalFilters
      ? { ...state.filters, ...params.additionalFilters }
      : state.filters;

    set({ loading: true });

    try {
      const queryParams = new URLSearchParams();

      if (filters.search) queryParams.set("search", filters.search);
      if (filters.tracks.length > 0) queryParams.set("track", filters.tracks.join(","));
      if (filters.domains.length > 0) queryParams.set("domain", filters.domains.join(","));
      if (filters.regions.length > 0) queryParams.set("region", filters.regions.join(","));
      if (filters.closingStatuses.length > 0) {
        queryParams.set("closingStatus", filters.closingStatuses.join(","));
      }
      if (filters.visaSponsorship !== null) {
        queryParams.set("visaSponsorship", String(filters.visaSponsorship));
      }
      if (filters.internationalFriendly !== null) {
        queryParams.set("internationalFriendly", String(filters.internationalFriendly));
      }
      if (filters.matchScoreRange[0] > 0 || filters.matchScoreRange[1] < 100) {
        queryParams.set("matchScoreMin", String(filters.matchScoreRange[0]));
        queryParams.set("matchScoreMax", String(filters.matchScoreRange[1]));
      }
      if (filters.daysRemainingRange[0] > 0 || filters.daysRemainingRange[1] < 365) {
        queryParams.set("daysRemainingMin", String(filters.daysRemainingRange[0]));
        queryParams.set("daysRemainingMax", String(filters.daysRemainingRange[1]));
      }
      if (filters.durationMonths.length > 0) {
        queryParams.set("durationMonths", filters.durationMonths.join(","));
      }
      if (filters.companyIds.length > 0) {
        queryParams.set("companyId", filters.companyIds.join(","));
      }
      queryParams.set("sortBy", filters.sortBy);
      queryParams.set("sortOrder", filters.sortOrder);
      if (params?.page) queryParams.set("page", String(params.page));
      if (params?.limit) queryParams.set("limit", String(params.limit));

      const response = await fetch(`/api/opportunities?${queryParams.toString()}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const result = await response.json();

      set({
        opportunities: result.data.opportunities ?? [],
        loading: false,
      });

      return { success: true };
    } catch (error) {
      set({ loading: false });
      console.error("Failed to fetch opportunities:", error);
      return { success: false };
    }
  },

  activeFilterCount: () => {
    const filters = get().filters;
    let count = 0;
    if (filters.search) count++;
    if (filters.tracks.length > 0) count++;
    if (filters.domains.length > 0) count++;
    if (filters.regions.length > 0) count++;
    if (filters.visaSponsorship !== null) count++;
    if (filters.internationalFriendly !== null) count++;
    if (filters.closingStatuses.length > 0) count++;
    if (filters.matchScoreRange[0] > 0 || filters.matchScoreRange[1] < 100) count++;
    if (filters.daysRemainingRange[0] > 0 || filters.daysRemainingRange[1] < 365) count++;
    if (filters.durationMonths.length > 0) count++;
    if (filters.companyIds.length > 0) count++;
    return count;
  },
}));
