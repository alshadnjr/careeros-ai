import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getAuthenticatedUserId, handleApiError } from "@/lib/auth/middleware";

export async function GET(_request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId(_request);

    const [user, skillCount, appCount, achievementRows] = await Promise.all([
      db.user.findUnique({ where: { id: userId }, select: { learningStreak: true, dsaProblemsSolved: true, onboardingCompleted: true, createdAt: true } }),
      db.skillTracker.count({ where: { userId } }),
      db.applicationTracker.count({ where: { userId } }),
      db.achievement.findMany({ where: { userId }, orderBy: { createdAt: "desc" } }),
    ]);

    if (!user) throw new Error("User not found");

    const daysSinceJoined = Math.floor((Date.now() - user.createdAt.getTime()) / (1000 * 60 * 60 * 24));

    const badges = [
      {
        name: "Early Adopter",
        description: "Joined CareerOS in the first wave",
        icon: "Star",
        earned: daysSinceJoined < 90,
        category: "MILESTONE",
      },
      {
        name: "Profile Complete",
        description: "Completed onboarding and profile setup",
        earned: user.onboardingCompleted,
        progress: user.onboardingCompleted ? 1 : 0,
        threshold: 1,
        category: "MILESTONE",
      },
      {
        name: "Skill Collector",
        description: "Tracked your first skill",
        earned: skillCount >= 1,
        progress: Math.min(skillCount, 1),
        threshold: 1,
        category: "SKILLS",
      },
      {
        name: "Skill Master",
        description: "Track 8+ skills",
        earned: skillCount >= 8,
        progress: Math.min(skillCount, 8),
        threshold: 8,
        category: "SKILLS",
      },
      {
        name: "First Apply",
        description: "Submitted your first application",
        earned: appCount >= 1,
        progress: Math.min(appCount, 1),
        threshold: 1,
        category: "APPLICATIONS",
      },
      {
        name: "Application Star",
        description: "Submit 5 applications",
        earned: appCount >= 5,
        progress: Math.min(appCount, 5),
        threshold: 5,
        category: "APPLICATIONS",
      },
      {
        name: "7-Day Streak",
        description: "Maintain a 7-day learning streak",
        earned: user.learningStreak >= 7,
        progress: Math.min(user.learningStreak, 7),
        threshold: 7,
        category: "STREAK",
      },
      {
        name: "30-Day Streak",
        description: "Maintain a 30-day learning streak",
        earned: user.learningStreak >= 30,
        progress: Math.min(user.learningStreak, 30),
        threshold: 30,
        category: "STREAK",
      },
      {
        name: "DSA Beginner",
        description: "Solve 10 DSA problems",
        earned: user.dsaProblemsSolved >= 10,
        progress: Math.min(user.dsaProblemsSolved, 10),
        threshold: 10,
        category: "MILESTONE",
      },
      {
        name: "DSA Intermediate",
        description: "Solve 50 DSA problems",
        earned: user.dsaProblemsSolved >= 50,
        progress: Math.min(user.dsaProblemsSolved, 50),
        threshold: 50,
        category: "MILESTONE",
      },
      {
        name: "DSA Advanced",
        description: "Solve 150 DSA problems",
        earned: user.dsaProblemsSolved >= 150,
        progress: Math.min(user.dsaProblemsSolved, 150),
        threshold: 150,
        category: "MILESTONE",
      },
      ...achievementRows.map((a) => ({
        name: a.title,
        description: a.description ?? "",
        earned: a.isUnlocked,
        progress: a.progress,
        threshold: a.threshold,
        category: a.category,
      })),
    ];

    return Response.json({
      success: true,
      data: { badges, earned: badges.filter((b) => b.earned).length, total: badges.length, streak: user.learningStreak, longestStreak: user.learningStreak },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
