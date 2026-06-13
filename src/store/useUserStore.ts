import { create } from "zustand";

// ── Type Definitions ──

export interface SkillState {
  skillName: string;
  category: "Language" | "Framework" | "Tool" | "Platform" | "Domain" | "SoftSkill" | "Other";
  proficiency: number;
  targetProficiency: number;
  learningStreak: number;
  totalHoursInvested: number;
  isLearning: boolean;
  lastPracticedAt: string | null;
}

export interface TargetRole {
  id: string;
  title: string;
  domain: string;
  companyName: string;
  companySlug: string;
  priority: number;
}

export interface ReadinessBreakdown {
  overallScore: number;
  coreDomainSkillScore: number;
  projectCompletionScore: number;
  atsResumeVerificationScore: number;
  dsaMilestoneScore: number;
  experienceScore: number;
  certificationScore: number;
}

export interface LearningStreakMetrics {
  currentStreak: number;
  longestStreak: number;
  lastActivityDate: string | null;
  todayActive: boolean;
  streakAtRisk: boolean;
}

// ── Store Interface ──

interface UserStore {
  currentSkills: SkillState[];
  targetRoles: TargetRole[];
  readinessScore: number;
  readinessBreakdown: ReadinessBreakdown | null;
  learningStreak: LearningStreakMetrics;
  targetDomains: string[];
  dsaProblemsSolved: number;
  onboardingCompleted: boolean;
  loading: boolean;

  updateSkillProgress: (skillName: string, updates: Partial<SkillState>) => void;
  addSkill: (skill: SkillState) => void;
  removeSkill: (skillName: string) => void;
  addTargetRole: (role: TargetRole) => void;
  removeTargetRole: (roleId: string) => void;
  setTargetDomains: (domains: string[]) => void;
  syncReadinessScore: () => Promise<{ success: boolean }>;
  fetchUserProfile: () => Promise<{ success: boolean }>;
  recordActivity: (hours?: number) => void;
  incrementDsaProblems: () => void;
}

// ── Initial State ──

const DEFAULT_STREAK: LearningStreakMetrics = {
  currentStreak: 0,
  longestStreak: 0,
  lastActivityDate: null,
  todayActive: false,
  streakAtRisk: false,
};

// ── Store Implementation ──

export const useUserStore = create<UserStore>()((set, get) => ({
  currentSkills: [],
  targetRoles: [],
  readinessScore: 0,
  readinessBreakdown: null,
  learningStreak: { ...DEFAULT_STREAK },
  targetDomains: [],
  dsaProblemsSolved: 0,
  onboardingCompleted: false,
  loading: false,

  updateSkillProgress: (skillName, updates) => {
    set((state) => ({
      currentSkills: state.currentSkills.map((skill) =>
        skill.skillName === skillName
          ? { ...skill, ...updates }
          : skill
      ),
    }));

    if (updates.lastPracticedAt) {
      const state = get();
      const today = new Date().toISOString().split("T")[0];
      const lastDate = state.learningStreak.lastActivityDate;
      const currentStreak = state.learningStreak.currentStreak;

      let newStreak = currentStreak;
      if (lastDate) {
        const last = new Date(lastDate).toISOString().split("T")[0];
        const diffDays = Math.floor(
          (new Date(today).getTime() - new Date(last).getTime()) / (1000 * 60 * 60 * 24)
        );
        if (diffDays === 1) {
          newStreak = currentStreak + 1;
        } else if (diffDays > 1) {
          newStreak = 1;
        }
      } else {
        newStreak = 1;
      }

      const longestStreak = Math.max(newStreak, state.learningStreak.longestStreak);
      const todayDate = new Date().toISOString().split("T")[0];
      const lastActivityDate = updates.lastPracticedAt.split("T")[0];

      set({
        learningStreak: {
          currentStreak: newStreak,
          longestStreak,
          lastActivityDate: updates.lastPracticedAt,
          todayActive: lastActivityDate === todayDate,
          streakAtRisk: lastActivityDate
            ? Math.floor(
                (new Date(todayDate).getTime() - new Date(lastActivityDate).getTime()) /
                  (1000 * 60 * 60 * 24)
              ) >= 2
            : false,
        },
      });
    }
  },

  addSkill: (skill) => {
    set((state) => {
      const existing = state.currentSkills.find(
        (s) => s.skillName === skill.skillName
      );
      if (existing) {
        return {
          currentSkills: state.currentSkills.map((s) =>
            s.skillName === skill.skillName
              ? { ...s, ...skill, proficiency: Math.max(s.proficiency, skill.proficiency) }
              : s
          ),
        };
      }
      return { currentSkills: [...state.currentSkills, skill] };
    });
  },

  removeSkill: (skillName) => {
    set((state) => ({
      currentSkills: state.currentSkills.filter(
        (s) => s.skillName !== skillName
      ),
    }));
  },

  addTargetRole: (role) => {
    set((state) => {
      const exists = state.targetRoles.some(
        (r) =>
          r.title === role.title &&
          r.companyName === role.companyName &&
          r.domain === role.domain
      );
      if (exists) return state;
      return { targetRoles: [...state.targetRoles, role] };
    });
  },

  removeTargetRole: (roleId) => {
    set((state) => ({
      targetRoles: state.targetRoles.filter((r) => r.id !== roleId),
    }));
  },

  setTargetDomains: (domains) => {
    set({ targetDomains: domains });
  },

  syncReadinessScore: async () => {
    set({ loading: true });
    try {
      const response = await fetch("/api/analytics", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const result = await response.json();
      if (!result.data) throw new Error("No data in API response");
      const { summary, skillProgression } = result.data;

      const computedScore = Math.round(summary.readinessScore ?? 0);
      const computedBreakdown: ReadinessBreakdown = {
        overallScore: computedScore,
        coreDomainSkillScore: summary.coreDomainSkillScore ?? 0,
        projectCompletionScore: summary.projectCompletionScore ?? 0,
        atsResumeVerificationScore: summary.atsResumeVerificationScore ?? 0,
        dsaMilestoneScore: summary.dsaMilestoneScore ?? 0,
        experienceScore: summary.experienceScore ?? 0,
        certificationScore: summary.certificationScore ?? 0,
      };

      set({
        readinessScore: computedScore,
        readinessBreakdown: computedBreakdown,
        loading: false,
      });

      return { success: true };
    } catch (error) {
      set({ loading: false });
      console.error("Failed to sync readiness score:", error);

      const state = get();
      const skillCount = state.currentSkills.length;
      const avgProficiency =
        skillCount > 0
          ? Math.round(
              state.currentSkills.reduce((sum, s) => sum + s.proficiency, 0) /
                skillCount
            )
          : 0;

      const fallbackScore = Math.min(
        100,
        Math.round(avgProficiency * 0.4 + state.dsaProblemsSolved * 0.15 + 10)
      );

      set({ readinessScore: fallbackScore });
      return { success: false };
    }
  },

  fetchUserProfile: async () => {
    set({ loading: true });
    try {
      const response = await fetch("/api/user/profile", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const result = await response.json();
      if (!result.data) throw new Error("No data in API response");
      const user = result.data;

      const skills: SkillState[] = (user.skills ?? []).map(
        (s: Record<string, unknown>) => ({
          skillName: s.skillName as string,
          category: (s.category as SkillState["category"]) ?? "Other",
          proficiency: (s.proficiency as number) ?? 0,
          targetProficiency: (s.targetProficiency as number) ?? 80,
          learningStreak: (s.learningStreak as number) ?? 0,
          totalHoursInvested: (s.totalHoursInvested as number) ?? 0,
          isLearning: (s.isLearning as boolean) ?? false,
          lastPracticedAt: (s.lastPracticedAt as string) ?? null,
        })
      );

      set({
        currentSkills: skills,
        targetDomains: user.targetDomains ?? [],
        dsaProblemsSolved: user.dsaProblemsSolved ?? 0,
        onboardingCompleted: user.onboardingCompleted ?? false,
        learningStreak: {
          currentStreak: user.learningStreak ?? 0,
          longestStreak: user.longestStreak ?? user.learningStreak ?? 0,
          lastActivityDate: user.lastActiveAt ?? null,
          todayActive: false,
          streakAtRisk: false,
        },
        loading: false,
      });

      return { success: true };
    } catch (error) {
      set({ loading: false });
      console.error("Failed to fetch user profile:", error);
      return { success: false };
    }
  },

  recordActivity: (hours = 0) => {
    const state = get();
    const today = new Date().toISOString().split("T")[0];
    const lastDate = state.learningStreak.lastActivityDate
      ? new Date(state.learningStreak.lastActivityDate).toISOString().split("T")[0]
      : null;

    let newStreak = state.learningStreak.currentStreak;
    if (lastDate === today) {
      // Already active today, no streak change
    } else if (lastDate) {
      const diffDays = Math.floor(
        (new Date(today).getTime() - new Date(lastDate!).getTime()) /
          (1000 * 60 * 60 * 24)
      );
      newStreak = diffDays === 1 ? state.learningStreak.currentStreak + 1 : 1;
    } else {
      newStreak = 1;
    }

    const longestStreak = Math.max(newStreak, state.learningStreak.longestStreak);

    set({
      learningStreak: {
        currentStreak: newStreak,
        longestStreak,
        lastActivityDate: new Date().toISOString(),
        todayActive: true,
        streakAtRisk: false,
      },
    });
  },

  incrementDsaProblems: () => {
    set((state) => ({
      dsaProblemsSolved: state.dsaProblemsSolved + 1,
    }));
  },
}));
