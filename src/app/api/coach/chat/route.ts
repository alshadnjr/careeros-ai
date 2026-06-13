import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getAuthenticatedUserId, handleApiError } from "@/lib/auth/middleware";

const FALLBACK_RESPONSES: Record<string, string> = {
  resume: "To optimize your resume for ATS: 1) Use a clean, single-column layout 2) Include keywords from the job description 3) Quantify achievements with metrics 4) Keep it to one page if you have <10 years experience 5) Use standard section headings. Want me to review specific sections?",
  interview: "For technical interviews: 1) Master the STAR method (Situation, Task, Action, Result) 2) Practice on LeetCode (target 150 problems) 3) Review system design for senior roles 4) Prepare 2-3 strong questions to ask 5) Do mock interviews. Which stage are you preparing for?",
  skill: "Based on your profile, focus on: 1) System Design (required for senior roles) 2) Cloud platforms (AWS/GCP/Azure) 3) Your identified skill gaps. I can suggest specific learning resources — just ask!",
  strategy: "Your application strategy should be: 1) Apply to 5-10 positions per week 2) Tailor each resume 3) Network with 2-3 employees per target company 4) Track all applications 5) Follow up after 1 week. Want to optimize for specific companies?",
  company: "To research companies effectively: 1) Check Levels.fyi for compensation 2) Read Glassdoor reviews 3) Look at recent funding/growth news 4) Follow employees on LinkedIn 5) Check visa sponsorship policies. Which company are you targeting?",
  default: "I can help with:\n• Resume optimization for ATS\n• Interview preparation strategies\n• Skill gap analysis and learning plans\n• Company research and salary insights\n• Career path recommendations\n• Application strategy\n\nWhat would you like to focus on?",
};

function fallbackResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("resume") || lower.includes("cv") || lower.includes("ats")) return FALLBACK_RESPONSES.resume;
  if (lower.includes("interview") || lower.includes("mock") || lower.includes("star")) return FALLBACK_RESPONSES.interview;
  if (lower.includes("skill") || lower.includes("learn") || lower.includes("course")) return FALLBACK_RESPONSES.skill;
  if (lower.includes("strategy") || lower.includes("apply") || lower.includes("application")) return FALLBACK_RESPONSES.strategy;
  if (lower.includes("company") || lower.includes("google") || lower.includes("openai") || lower.includes("stripe") || lower.includes("research")) return FALLBACK_RESPONSES.company;
  return FALLBACK_RESPONSES.default;
}

export async function POST(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId(request);
    const { message, history } = await request.json();

    if (!message || typeof message !== "string") {
      return Response.json({ success: false, error: { code: "VALIDATION_ERROR", message: "Message is required" } }, { status: 400 });
    }

    // Fetch user context for personalized responses
    const [user, skills] = await Promise.all([
      db.user.findUnique({
        where: { id: userId },
        select: { name: true, targetDomains: true, targetRoles: true, dsaProblemsSolved: true, learningStreak: true },
      }),
      db.skillTracker.findMany({ where: { userId }, select: { skillName: true, proficiency: true, targetProficiency: true } }),
    ]);

    const groqKey = process.env.GROQ_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    if (!groqKey && !openaiKey) {
      const response = fallbackResponse(message);
      return Response.json({ success: true, data: { response } });
    }

    const systemPrompt = `You are CareerOS AI, a career coach for students and early-career professionals. Be concise, practical, and encouraging.

User profile:
- Name: ${user?.name ?? "User"}
- Target domains: ${(user?.targetDomains ?? []).join(", ") || "Not set"}
- Target roles: ${(user?.targetRoles ?? []).join(", ") || "Not set"}
- DSA problems solved: ${user?.dsaProblemsSolved ?? 0}
- Learning streak: ${user?.learningStreak ?? 0} days
- Skills tracked: ${skills.map((s) => `${s.skillName} (${s.proficiency}%/target ${s.targetProficiency ?? 80}%)`).join(", ") || "None yet"}

Help with resume reviews, interview prep, skill gaps, company research, application strategy, career advice. Keep responses under 200 words.`;

    const messages = [
      { role: "system", content: systemPrompt },
      ...(Array.isArray(history) ? history.slice(-10) : []),
      { role: "user", content: message },
    ];

    // Prefer Groq (free) over OpenAI (paid)
    const useGroq = !!groqKey;
    const baseUrl = useGroq ? "https://api.groq.com/openai/v1" : "https://api.openai.com/v1";
    const apiKey = useGroq ? groqKey : openaiKey!;
    const model = useGroq ? "llama-3.3-70b-versatile" : "gpt-4o-mini";

    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!res.ok) {
      const body = await res.text();
      console.error(`${useGroq ? "Groq" : "OpenAI"} API error:`, res.status, body);
      const response = fallbackResponse(message);
      return Response.json({ success: true, data: { response } });
    }

    const json = await res.json();
    const response = json.choices?.[0]?.message?.content ?? fallbackResponse(message);

    return Response.json({ success: true, data: { response } });
  } catch (error) {
    return handleApiError(error);
  }
}
