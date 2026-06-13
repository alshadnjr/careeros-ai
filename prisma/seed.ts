import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding CareerOS AI...");

  // Clean existing data
  await prisma.applicationTracker.deleteMany();
  await prisma.opportunity.deleteMany();
  await prisma.company.deleteMany();
  await prisma.skillTracker.deleteMany();
  await prisma.user.deleteMany();

  // ── User ──
  const user = await prisma.user.create({
    data: {
      email: "alex@careeros.ai",
      name: "Alex Chen",
      avatarUrl: null,
      university: "Stanford University",
      major: "Computer Science",
      graduationYear: 2027,
      gpa: 3.82,
      githubUrl: "https://github.com/alexchen",
      linkedinUrl: "https://linkedin.com/in/alexchen",
      targetDomains: ["Software Engineering", "Machine Learning", "Quantitative Research"],
      targetZones: ["USA", "REMOTE"],
      targetRoles: ["SWE Intern", "AI Residency", "Quant Intern"],
      visaRequired: true,
      internationalFriendly: true,
      preferredDurationMonths: [3, 6, 12],
      minStipend: 5000,
      stipendCurrency: "USD",
      dsaProblemsSolved: 87,
      learningStreak: 8,
      onboardingCompleted: true,
      subscriptionTier: "PRO",
      lastActiveAt: new Date(),
    },
  });

  // ── Skills ──
  const skillData = [
    { name: "System Design", category: "BACKEND", proficiency: 55, targetProficiency: 80 },
    { name: "Kubernetes", category: "DEVOPS", proficiency: 30, targetProficiency: 70 },
    { name: "PyTorch", category: "ML_AI", proficiency: 70, targetProficiency: 85 },
    { name: "React", category: "FRONTEND", proficiency: 85, targetProficiency: 90 },
    { name: "Python", category: "LANGUAGE", proficiency: 90, targetProficiency: 95 },
    { name: "SQL", category: "DATA", proficiency: 75, targetProficiency: 85 },
    { name: "C++", category: "LANGUAGE", proficiency: 60, targetProficiency: 80 },
    { name: "Docker", category: "DEVOPS", proficiency: 45, targetProficiency: 75 },
  ];

  for (const skill of skillData) {
    await prisma.skillTracker.create({
      data: {
        userId: user.id,
        skillName: skill.name,
        category: skill.category,
        proficiency: skill.proficiency,
        targetProficiency: skill.targetProficiency,
        isVerified: false,
      },
    });
  }

  // ── Companies ──
  const companies = await Promise.all([
    prisma.company.create({
      data: {
        name: "Google",
        slug: "google",
        description: "Google LLC is an American multinational technology company focusing on AI, software, and internet services.",
        website: "https://careers.google.com",
        industryCategory: "Technology",
        sector: "Big Tech",
        headquarters: "Mountain View, CA",
        regions: ["USA", "EUROPE", "REMOTE"],
        interviewStageCount: 5,
        typicalOfferTimeline: "2-4 weeks",
        sponsorshipPolicy: "Full visa sponsorship available for STEM roles",
      },
    }),
    prisma.company.create({
      data: {
        name: "OpenAI",
        slug: "openai",
        description: "OpenAI is an AI research and deployment company dedicated to ensuring AGI benefits all of humanity.",
        website: "https://openai.com/careers",
        industryCategory: "Artificial Intelligence",
        sector: "Big Tech",
        headquarters: "San Francisco, CA",
        regions: ["USA", "REMOTE"],
        interviewStageCount: 6,
        typicalOfferTimeline: "3-6 weeks",
        sponsorshipPolicy: "Visa sponsorship available for research roles",
      },
    }),
    prisma.company.create({
      data: {
        name: "Stripe",
        slug: "stripe",
        description: "Stripe is a financial infrastructure platform for businesses.",
        website: "https://stripe.com/jobs",
        industryCategory: "Fintech",
        sector: "Big Tech",
        headquarters: "San Francisco, CA",
        regions: ["USA", "EUROPE", "REMOTE", "SINGAPORE"],
        interviewStageCount: 4,
        typicalOfferTimeline: "2-3 weeks",
        sponsorshipPolicy: "Visa sponsorship available for engineering roles",
      },
    }),
  ]);

  // ── Opportunities ──
  const now = new Date();

  const opportunities = [
    {
      companyIdx: 0, // Google
      title: "Software Engineering Intern",
      track: "INTERNSHIP" as const,
      domain: "Software Engineering",
      location: "Mountain View, CA",
      region: "USA" as const,
      visaSponsorship: true,
      internationalFriendly: true,
      stipendMin: 8000,
      stipendMax: 10000,
      currency: "USD",
      durationMonths: [3, 6],
      applicationDeadline: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000), // 5 days
      startDate: new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000),
      url: "https://careers.google.com/internships",
      description: "Build the future of AI-powered search and services.",
      skillsRequired: ["Python", "C++", "System Design"],
      matchScore: 94,
    },
    {
      companyIdx: 0, // Google
      title: "ML Engineering Intern",
      track: "INTERNSHIP" as const,
      domain: "Machine Learning",
      location: "Mountain View, CA",
      region: "USA" as const,
      visaSponsorship: true,
      internationalFriendly: true,
      stipendMin: 9000,
      stipendMax: 11000,
      currency: "USD",
      durationMonths: [6],
      applicationDeadline: new Date(now.getTime() + 18 * 24 * 60 * 60 * 1000), // 18 days
      startDate: new Date(now.getTime() + 120 * 24 * 60 * 60 * 1000),
      url: "https://careers.google.com/internships",
      description: "Work on cutting-edge ML models for search, ads, and beyond.",
      skillsRequired: ["Python", "PyTorch", "Machine Learning"],
      matchScore: 88,
    },
    {
      companyIdx: 1, // OpenAI
      title: "AI Research Residency",
      track: "FELLOWSHIP" as const,
      domain: "Artificial Intelligence",
      location: "San Francisco, CA",
      region: "USA" as const,
      visaSponsorship: true,
      internationalFriendly: true,
      stipendMin: 10000,
      stipendMax: 12000,
      currency: "USD",
      durationMonths: [6, 12],
      applicationDeadline: new Date(now.getTime() + 34 * 24 * 60 * 60 * 1000), // 34 days
      startDate: new Date(now.getTime() + 150 * 24 * 60 * 60 * 1000),
      url: "https://openai.com/careers/residency",
      description: "Contribute to frontier AI research alongside renowned scientists.",
      skillsRequired: ["Python", "PyTorch", "Machine Learning", "Mathematics"],
      matchScore: 82,
    },
    {
      companyIdx: 2, // Stripe
      title: "Data Engineering Intern",
      track: "INTERNSHIP" as const,
      domain: "Data Engineering",
      location: "San Francisco, CA",
      region: "USA" as const,
      visaSponsorship: true,
      internationalFriendly: true,
      stipendMin: 7500,
      stipendMax: 9500,
      currency: "USD",
      durationMonths: [3, 6],
      applicationDeadline: new Date(now.getTime() + 28 * 24 * 60 * 60 * 1000), // 28 days
      startDate: new Date(now.getTime() + 100 * 24 * 60 * 60 * 1000),
      url: "https://stripe.com/jobs/internships",
      description: "Build the data infrastructure powering global payments.",
      skillsRequired: ["Python", "SQL", "Kubernetes"],
      matchScore: 91,
    },
    {
      companyIdx: 0, // Google
      title: "STEP Internship",
      track: "INTERNSHIP" as const,
      domain: "Software Engineering",
      location: "Mountain View, CA",
      region: "USA" as const,
      visaSponsorship: true,
      internationalFriendly: true,
      stipendMin: 7000,
      stipendMax: 8000,
      currency: "USD",
      durationMonths: [3],
      applicationDeadline: new Date(now.getTime() + 45 * 24 * 60 * 60 * 1000), // 45 days
      startDate: new Date(now.getTime() + 110 * 24 * 60 * 60 * 1000),
      url: "https://careers.google.com/step",
      description: "First-year CS internship with mentorship and hands-on projects.",
      skillsRequired: ["Python", "C++"],
      matchScore: 76,
    },
    {
      companyIdx: 2, // Stripe
      title: "Backend Engineering Intern",
      track: "INTERNSHIP" as const,
      domain: "Backend Engineering",
      location: "Remote",
      region: "REMOTE" as const,
      visaSponsorship: false,
      internationalFriendly: false,
      stipendMin: 7000,
      stipendMax: 8500,
      currency: "USD",
      durationMonths: [3, 6],
      applicationDeadline: new Date(now.getTime() + 60 * 24 * 60 * 60 * 1000), // 60 days
      startDate: new Date(now.getTime() + 130 * 24 * 60 * 60 * 1000),
      url: "https://stripe.com/jobs/internships",
      description: "Design and build distributed systems powering payments.",
      skillsRequired: ["Python", "SQL", "System Design", "Docker"],
      matchScore: 85,
    },
  ];

  for (const opp of opportunities) {
    const company = companies[opp.companyIdx];
    const slug = `${company.slug}-${opp.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;
    const risk = computeRiskEngine(opp.applicationDeadline, opp.matchScore);
    await prisma.opportunity.create({
      data: {
        companyId: company.id,
        title: opp.title,
        slug,
        track: opp.track,
        domain: opp.domain,
        location: opp.location,
        region: opp.region,
        visaSponsorship: opp.visaSponsorship,
        internationalFriendly: opp.internationalFriendly,
        stipendMin: opp.stipendMin,
        stipendMax: opp.stipendMax,
        currency: opp.currency,
        durationMonths: opp.durationMonths,
        applicationDeadline: opp.applicationDeadline,
        startDate: opp.startDate,
        url: opp.url,
        description: opp.description,
        skillsRequired: opp.skillsRequired,
        matchScore: opp.matchScore,
        daysRemaining: risk.daysRemaining,
        closingStatus: risk.closingStatus,
        priorityScore: risk.priorityScore,
        isActive: true,
      },
    });
  }

  // ── Applications ──
  const allOpps = await prisma.opportunity.findMany({ take: 3 });
  if (allOpps.length >= 3) {
    await prisma.applicationTracker.create({
      data: {
        userId: user.id,
        opportunityId: allOpps[0].id,
        status: "APPLIED",
        notes: "Completed OA, waiting for interview",
        resumeVersionId: "v2.3-ats-optimized",
        appliedAt: new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000),
      },
    });
    await prisma.applicationTracker.create({
      data: {
        userId: user.id,
        opportunityId: allOpps[1].id,
        status: "INTERESTED",
        notes: "Need to tailor resume for ML focus",
      },
    });
    await prisma.applicationTracker.create({
      data: {
        userId: user.id,
        opportunityId: allOpps[2].id,
        status: "OFFER",
        notes: "Received verbal offer, negotiating start date",
        resumeVersionId: "v2.1-ml-focused",
        appliedAt: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000),
        offerReceivedAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
      },
    });
  }

  console.log("✅ Seed complete: 1 user, 8 skills, 3 companies, 6 opportunities, 3 applications");
}

function computeRiskEngine(deadline: Date, matchScore: number | null) {
  const daysRemaining = Math.max(0, Math.ceil((deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24)));
  const priorityScore = Math.round(0.50 * (1 - daysRemaining / 90) * 100 + 0.30 * (matchScore ?? 50) + 0.20 * 50);
  let closingStatus: "GREEN" | "YELLOW" | "RED" = "GREEN";
  if (daysRemaining <= 7 && priorityScore >= 75) closingStatus = "RED";
  else if (daysRemaining <= 21 && priorityScore >= 50) closingStatus = "YELLOW";
  return { daysRemaining: Math.round(daysRemaining), priorityScore: Math.round(Math.min(100, Math.max(0, priorityScore))), closingStatus };
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
