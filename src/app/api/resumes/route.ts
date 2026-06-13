import { NextRequest } from "next/server";
import { getAuthenticatedUserId, handleApiError } from "@/lib/auth/middleware";

const KEYWORDS_DB: Record<string, string[]> = {
  default: ["TypeScript", "Next.js", "React", "Prisma", "PostgreSQL", "Python", "Git", "Docker", "REST APIs", "Tailwind CSS"],
  swe: ["Java", "Python", "C++", "Data Structures", "Algorithms", "System Design", "Distributed Systems", "SQL", "Git", "Linux"],
  ml: ["Python", "PyTorch", "TensorFlow", "NumPy", "Pandas", "Scikit-learn", "Computer Vision", "NLP", "Transformers", "CUDA"],
  frontend: ["TypeScript", "React", "Next.js", "Vue.js", "CSS", "HTML", "GraphQL", "Tailwind CSS", "Jest", "Webpack"],
  backend: ["Go", "Rust", "Node.js", "Python", "PostgreSQL", "Redis", "Kubernetes", "gRPC", "Kafka", "AWS"],
  research: ["Python", "MATLAB", "R", "LaTeX", "Research Methods", "Statistics", "Data Analysis", "Scientific Writing", "LabView", "Signal Processing"],
};

const MISSING_SKILLS_DB: Record<string, string[]> = {
  default: ["System Design", "Kubernetes", "GraphQL", "Redis", "gRPC", "WebSockets", "CI/CD", "Monitoring"],
  swe: ["System Design", "Distributed Tracing", "Load Balancing", "Database Indexing", "API Gateway", "Microservices", "Protocol Buffers"],
  ml: ["MLOps", "Docker", "Kubernetes", "Data Pipelines", "A/B Testing", "Model Deployment", "Feature Engineering", "Bayesian Statistics"],
  frontend: ["Webpack", "Next.js SSR", "Accessibility", "Web Animations", "State Machines", "Storybook", "E2E Testing"],
  backend: ["GraphQL", "gRPC", "Kafka", "Redis", "Kubernetes", "Docker", "CI/CD", "Database Sharding", "Rate Limiting"],
  research: ["Python", "Docker", "Git", "Machine Learning", "SQL", "Cloud Computing", "Deep Learning", "NLP"],
};

function detectCategory(filename: string): string {
  const lower = filename.toLowerCase();
  if (lower.includes("ml") || lower.includes("machine") || lower.includes("ai") || lower.includes("data")) return "ml";
  if (lower.includes("swe") || lower.includes("software") || lower.includes("general")) return "swe";
  if (lower.includes("frontend") || lower.includes("front") || lower.includes("ui") || lower.includes("web")) return "frontend";
  if (lower.includes("backend") || lower.includes("back") || lower.includes("api") || lower.includes("server")) return "backend";
  if (lower.includes("research") || lower.includes("res") || lower.includes("lab") || lower.includes("phd")) return "research";
  return "default";
}

export async function POST(request: NextRequest) {
  try {
    await getAuthenticatedUserId(request);
    const { resumeName } = await request.json();
    const category = detectCategory(resumeName ?? "");
    const keywords = KEYWORDS_DB[category] ?? KEYWORDS_DB.default;
    const missing = MISSING_SKILLS_DB[category] ?? MISSING_SKILLS_DB.default;

    await new Promise((r) => setTimeout(r, 1500));

    return Response.json({
      success: true,
      data: {
        resumeName,
        category,
        extractedKeywords: keywords,
        missingSkills: missing,
        totalKeywords: keywords.length,
        totalMissing: missing.length,
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
