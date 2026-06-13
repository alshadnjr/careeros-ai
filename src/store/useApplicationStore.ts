import { create } from "zustand";

export type ApplicationStatus =
  | "INTERESTED" | "APPLIED" | "RESUME_SCREENING" | "ONLINE_ASSESSMENT"
  | "TECHNICAL_INTERVIEW" | "HR_INTERVIEW" | "FINAL_ROUND"
  | "OFFER" | "REJECTED" | "WITHDRAWN";

export interface Application {
  id: string;
  opportunityId: string;
  status: ApplicationStatus;
  notes: string | null;
  resumeVersionId: string | null;
  interestedAt: string;
  appliedAt: string | null;
  offerReceivedAt: string | null;
  rejectedAt: string | null;
  opportunity: {
    id: string;
    title: string;
    slug: string;
    track: string;
    matchScore: number | null;
    daysRemaining: number;
    company: { id: string; name: string; slug: string; logoUrl: string | null };
  };
}

const PIPELINE_GROUPS: { key: ApplicationStatus; label: string }[] = [
  { key: "INTERESTED", label: "Interested" },
  { key: "APPLIED", label: "Applied" },
  { key: "RESUME_SCREENING", label: "Screening" },
  { key: "ONLINE_ASSESSMENT", label: "Online Assessment" },
  { key: "TECHNICAL_INTERVIEW", label: "Technical" },
  { key: "HR_INTERVIEW", label: "HR Interview" },
  { key: "FINAL_ROUND", label: "Final Round" },
  { key: "OFFER", label: "Offer" },
  { key: "REJECTED", label: "Rejected" },
  { key: "WITHDRAWN", label: "Withdrawn" },
];

interface ApplicationStore {
  applications: Application[];
  pipelineCounts: Record<string, number>;
  loading: boolean;
  error: string | null;

  fetchApplications: () => Promise<void>;
  createApplication: (opportunityId: string) => Promise<boolean>;
  updateStatus: (id: string, status: ApplicationStatus) => Promise<boolean>;
  deleteApplication: (id: string) => Promise<boolean>;
  getPipelineGroups: () => { key: ApplicationStatus; label: string; items: Application[] }[];
}

export const useApplicationStore = create<ApplicationStore>()((set, get) => ({
  applications: [],
  pipelineCounts: {},
  loading: false,
  error: null,

  fetchApplications: async () => {
    set({ loading: true, error: null });
    try {
      const res = await fetch("/api/applications");
      const json = await res.json();
      if (!json.success) throw new Error(json.error?.message ?? "Failed to fetch");
      const apps: Application[] = json.data.applications ?? [];
      const counts: Record<string, number> = {};
      for (const a of apps) {
        counts[a.status] = (counts[a.status] ?? 0) + 1;
      }
      set({ applications: apps, pipelineCounts: counts, loading: false });
    } catch (e) {
      set({ error: (e as Error).message, loading: false });
    }
  },

  createApplication: async (opportunityId) => {
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ opportunityId, status: "INTERESTED" }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error?.message ?? "Failed");
      await get().fetchApplications();
      return true;
    } catch { return false; }
  },

  updateStatus: async (id, status) => {
    try {
      const res = await fetch(`/api/applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error?.message ?? "Failed");
      await get().fetchApplications();
      return true;
    } catch { return false; }
  },

  deleteApplication: async (id) => {
    try {
      const res = await fetch(`/api/applications/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (!json.success) throw new Error(json.error?.message ?? "Failed");
      await get().fetchApplications();
      return true;
    } catch { return false; }
  },

  getPipelineGroups: () => {
    const apps = get().applications;
    return PIPELINE_GROUPS.map((g) => ({
      key: g.key,
      label: g.label,
      items: apps.filter((a) => a.status === g.key),
    }));
  },
}));
