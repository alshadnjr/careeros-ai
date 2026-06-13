import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getAuthenticatedUserId, handleApiError } from "@/lib/auth/middleware";

export async function POST(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId(request);
    const { resumeName } = await request.json();

    const [skills, opportunities] = await Promise.all([
      db.skillTracker.findMany({ where: { userId }, select: { skillName: true, proficiency: true } }),
      db.opportunity.findMany({
        where: { isActive: true, track: "INTERNSHIP" },
        select: { id: true, title: true, company: { select: { name: true, slug: true } }, skillsRequired: true, domain: true, url: true, matchScore: true },
        take: 30,
      }),
    ]);

    const userSkills = skills.map((s) => s.skillName.toLowerCase());
    const topSkills = skills.filter((s) => s.proficiency >= 50).map((s) => s.skillName.toLowerCase());

    const matches = opportunities.map((opp) => {
      const reqSkills = opp.skillsRequired.map((s) => s.toLowerCase());
      const matched = reqSkills.filter((s) => userSkills.includes(s));
      const strongMatch = reqSkills.filter((s) => topSkills.includes(s));
      const coverage = reqSkills.length > 0 ? Math.round((matched.length / reqSkills.length) * 100) : 0;
      return {
        id: opp.id,
        title: opp.title,
        company: opp.company.name,
        companySlug: opp.company.slug,
        domain: opp.domain,
        url: opp.url,
        skillsRequired: opp.skillsRequired,
        matchedSkills: matched,
        strongMatchCount: strongMatch.length,
        coverage,
        matchScore: opp.matchScore?.toNumber() ?? coverage,
      };
    });

    const ranked = matches.sort((a, b) => b.coverage - a.coverage).slice(0, 10);

    return Response.json({
      success: true,
      data: { resumeName, matches: ranked, totalAnalyzed: opportunities.length, userSkillCount: userSkills.length },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
