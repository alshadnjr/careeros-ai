import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getAuthenticatedUserId, handleApiError } from "@/lib/auth/middleware";

export async function GET(_request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId(_request);

    const [user, skills] = await Promise.all([
      db.user.findUnique({ where: { id: userId }, select: { targetDomains: true, targetRoles: true } }),
      db.skillTracker.findMany({ where: { userId }, orderBy: { proficiency: "asc" } }),
    ]);

    const gaps = skills
      .map((s) => ({ name: s.skillName, current: s.proficiency, target: s.targetProficiency ?? 80, gap: (s.targetProficiency ?? 80) - s.proficiency, category: s.category }))
      .filter((s) => s.gap > 0)
      .sort((a, b) => b.gap - a.gap);

    const roadmaps = (user?.targetDomains?.length ? user.targetDomains : ["Software Engineering"]).slice(0, 3).map((domain, i) => {
      const relevantGaps = gaps.filter((g) => g.gap > 10).slice(0, 5);
      return {
        id: `roadmap-${i}`,
        title: `${domain} Mastery`,
        domain,
        targetRole: user?.targetRoles?.[i] ?? null,
        totalStages: 10,
        currentStage: 0,
        progress: 0,
        isActive: true,
        skillCount: relevantGaps.length,
        estimatedTotalHours: relevantGaps.length * 20,
        skills: relevantGaps,
      };
    });

    return Response.json({ success: true, data: { roadmaps } });
  } catch (error) {
    return handleApiError(error);
  }
}
