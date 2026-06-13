import { NextRequest } from "next/server";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { getAuthenticatedUserId, getAuthenticatedUser, handleApiError, AuthError } from "@/lib/auth/middleware";

async function computeReadinessScore(userId: string) {
  const user = await db.user.findUnique({
    where: { id: userId },
    include: {
      skills: true,
      projectRecommendations: { where: { isCompleted: true } },
    },
  });
  if (!user) return 0;
  const totalSkills = user.skills.length;
  const avgProficiency = totalSkills > 0 ? user.skills.reduce((sum, s) => sum + s.proficiency, 0) / totalSkills : 0;
  const coreDomainSkillScore = avgProficiency;
  const completedProjects = user.projectRecommendations.length;
  const projectCompletionScore = Math.min((completedProjects / 5) * 100, 100);
  let atsResumeVerificationScore = 0;
  if (user.atsResumeVariants) {
    const variants = user.atsResumeVariants as Array<{ atsScore?: number }>;
    if (variants.length > 0) {
      const bestScore = Math.max(...variants.map((v) => v.atsScore ?? 0));
      atsResumeVerificationScore = bestScore >= 80 ? 100 : bestScore >= 60 ? bestScore * 0.5 : 0;
    }
  }
  const dsaMilestoneScore = Math.min((user.dsaProblemsSolved / 150) * 100, 100);
  const applications = await db.applicationTracker.findMany({
    where: { userId, status: { in: ["OFFER", "REJECTED"] } },
  });
  const experienceScore = Math.min(applications.length * 5, 100);
  const verifiedSkills = user.skills.filter((s) => s.isVerified).length;
  const certificationScore = Math.min((verifiedSkills / 3) * 100, 100);
  const rawScore = 0.25 * coreDomainSkillScore + 0.20 * projectCompletionScore + 0.20 * atsResumeVerificationScore + 0.15 * dsaMilestoneScore + 0.10 * experienceScore + 0.10 * certificationScore;
  return Math.min(100, Math.max(0, Math.round(rawScore)));
}

const ALLOWED_PROFILE_FIELDS = [
  "name", "university", "major", "graduationYear", "gpa",
  "githubUrl", "linkedinUrl", "portfolioUrl",
  "targetDomains", "targetZones", "targetCompanyIds", "targetRoles",
  "visaRequired", "internationalFriendly",
  "preferredDurationMonths", "minStipend", "stipendCurrency",
  "onboardingCompleted",
] as const;

type ProfileUpdatePayload = Record<string, string | number | boolean | string[] | number[] | null | undefined>;

function validateProfileUpdate(body: Record<string, unknown>): ProfileUpdatePayload {
  const validated: ProfileUpdatePayload = {};
  for (const [key, value] of Object.entries(body)) {
    if (!ALLOWED_PROFILE_FIELDS.includes(key as typeof ALLOWED_PROFILE_FIELDS[number])) continue;
    switch (key) {
      case "name": if (typeof value === "string" && value.length <= 128) validated.name = value; break;
      case "university": if (typeof value === "string" && value.length <= 256) validated.university = value; break;
      case "major": if (typeof value === "string" && value.length <= 256) validated.major = value; break;
      case "graduationYear": if (typeof value === "number" && value >= 1900 && value <= 2100) validated.graduationYear = value; break;
      case "gpa": if (typeof value === "number" && value >= 0 && value <= 4.33) validated.gpa = value; break;
      case "githubUrl": case "linkedinUrl": case "portfolioUrl":
        if (value === null || (typeof value === "string" && value.length <= 1024)) (validated as Record<string, unknown>)[key] = value ?? null;
        break;
      case "targetDomains": if (Array.isArray(value) && value.every((v) => typeof v === "string")) validated.targetDomains = value as string[]; break;
      case "targetZones":
        if (Array.isArray(value)) {
          const validZones = ["USA", "JAPAN", "AUSTRALIA", "GERMANY", "SINGAPORE", "EUROPE", "REMOTE"];
          if (value.every((v) => validZones.includes(v as string))) validated.targetZones = value as string[];
        }
        break;
      case "targetCompanyIds": if (Array.isArray(value) && value.every((v) => typeof v === "string")) validated.targetCompanyIds = value as string[]; break;
      case "targetRoles": if (Array.isArray(value) && value.every((v) => typeof v === "string")) validated.targetRoles = value as string[]; break;
      case "visaRequired": if (typeof value === "boolean") validated.visaRequired = value; break;
      case "internationalFriendly": if (typeof value === "boolean") validated.internationalFriendly = value; break;
      case "preferredDurationMonths": if (Array.isArray(value) && value.every((v) => typeof v === "number" && v >= 1 && v <= 12)) validated.preferredDurationMonths = value as number[]; break;
      case "minStipend": if (typeof value === "number" && value >= 0) validated.minStipend = value; break;
      case "stipendCurrency": if (typeof value === "string" && /^[A-Z]{3}$/.test(value)) validated.stipendCurrency = value; break;
      case "onboardingCompleted": if (typeof value === "boolean") validated.onboardingCompleted = value; break;
    }
  }
  return validated;
}

export async function GET(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId(request);
    const user = await db.user.findUnique({
      where: { id: userId },
      include: { skills: { orderBy: { proficiency: "desc" }, take: 50 }, learningRoadmaps: { where: { isActive: true }, orderBy: { createdAt: "desc" }, take: 5 }, applications: { orderBy: { updatedAt: "desc" }, take: 20 } },
    });
    if (!user) throw new AuthError("User not found", "NOT_FOUND");
    const readinessScore = await computeReadinessScore(userId);
    return Response.json({
      success: true,
      data: {
        id: user.id, email: user.email, name: user.name, avatarUrl: user.avatarUrl,
        university: user.university, major: user.major, graduationYear: user.graduationYear,
        gpa: user.gpa?.toNumber() ?? null, githubUrl: user.githubUrl, linkedinUrl: user.linkedinUrl,
        portfolioUrl: user.portfolioUrl, resumeUrl: user.resumeUrl, atsResumeVariants: user.atsResumeVariants,
        targetDomains: user.targetDomains, targetZones: user.targetZones, targetCompanyIds: user.targetCompanyIds,
        targetRoles: user.targetRoles, visaRequired: user.visaRequired, internationalFriendly: user.internationalFriendly,
        preferredDurationMonths: user.preferredDurationMonths, minStipend: user.minStipend?.toNumber() ?? null,
        stipendCurrency: user.stipendCurrency, onboardingCompleted: user.onboardingCompleted,
        subscriptionTier: user.subscriptionTier, dsaProblemsSolved: user.dsaProblemsSolved,
        learningStreak: user.learningStreak, longestStreak: user.learningStreak, lastActiveAt: user.lastActiveAt, readinessScore,
        skills: user.skills, activeRoadmaps: user.learningRoadmaps, recentApplications: user.applications, createdAt: user.createdAt,
      },
    });
  } catch (error) { return handleApiError(error); }
}

export async function PATCH(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId(request);
    const body: Record<string, unknown> = await request.json();
    const validatedFields = validateProfileUpdate(body);
    if (Object.keys(validatedFields).length === 0) {
      return Response.json({ success: false, error: { code: "VALIDATION_ERROR", message: "No valid profile fields provided for update" } }, { status: 400 });
    }
    const updatedUser = await db.user.update({
      where: { id: userId },
      data: { ...(validatedFields as Prisma.UserUpdateInput), lastActiveAt: new Date() },
      select: { id: true, email: true, name: true, avatarUrl: true, university: true, major: true, graduationYear: true, gpa: true, githubUrl: true, linkedinUrl: true, portfolioUrl: true, resumeUrl: true, targetDomains: true, targetZones: true, targetCompanyIds: true, targetRoles: true, visaRequired: true, internationalFriendly: true, preferredDurationMonths: true, minStipend: true, stipendCurrency: true, onboardingCompleted: true, subscriptionTier: true, dsaProblemsSolved: true, learningStreak: true, lastActiveAt: true },
    });
    const readinessScore = await computeReadinessScore(userId);
    return Response.json({ success: true, data: { ...updatedUser, gpa: updatedUser.gpa?.toNumber() ?? null, minStipend: updatedUser.minStipend?.toNumber() ?? null, readinessScore } });
  } catch (error) { return handleApiError(error); }
}
