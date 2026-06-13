import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding CareerOS AI...");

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
  const companyDefs = [
    { name: "Google", slug: "google", sector: "Big Tech", industryCategory: "Technology", headquarters: "Mountain View, CA", website: "https://careers.google.com", regions: ["USA", "EUROPE", "REMOTE"] as const, sponsorship: "Full visa sponsorship for STEM roles" },
    { name: "Meta", slug: "meta", sector: "Big Tech", industryCategory: "Technology", headquarters: "Menlo Park, CA", website: "https://metacareers.com", regions: ["USA", "EUROPE", "REMOTE"] as const, sponsorship: "Visa sponsorship available" },
    { name: "Apple", slug: "apple", sector: "Big Tech", industryCategory: "Technology", headquarters: "Cupertino, CA", website: "https://apple.com/jobs", regions: ["USA", "EUROPE", "REMOTE"] as const, sponsorship: "Visa sponsorship for engineering roles" },
    { name: "Microsoft", slug: "microsoft", sector: "Big Tech", industryCategory: "Technology", headquarters: "Redmond, WA", website: "https://careers.microsoft.com", regions: ["USA", "EUROPE", "REMOTE"] as const, sponsorship: "Full visa sponsorship" },
    { name: "OpenAI", slug: "openai", sector: "Big Tech", industryCategory: "Artificial Intelligence", headquarters: "San Francisco, CA", website: "https://openai.com/careers", regions: ["USA", "REMOTE"] as const, sponsorship: "Visa for research roles" },
    { name: "Stripe", slug: "stripe", sector: "Big Tech", industryCategory: "Fintech", headquarters: "San Francisco, CA", website: "https://stripe.com/jobs", regions: ["USA", "EUROPE", "REMOTE", "SINGAPORE"] as const, sponsorship: "Visa for engineering roles" },
    { name: "Netflix", slug: "netflix", sector: "Big Tech", industryCategory: "Technology", headquarters: "Los Gatos, CA", website: "https://netflix.com/careers", regions: ["USA", "REMOTE"] as const, sponsorship: "Selective visa sponsorship" },
    { name: "Amazon", slug: "amazon", sector: "Big Tech", industryCategory: "Technology", headquarters: "Seattle, WA", website: "https://amazon.jobs", regions: ["USA", "EUROPE", "JAPAN", "AUSTRALIA", "SINGAPORE", "REMOTE"] as const, sponsorship: "Full visa sponsorship" },
    { name: "Nvidia", slug: "nvidia", sector: "Big Tech", industryCategory: "Semiconductor", headquarters: "Santa Clara, CA", website: "https://nvidia.com/careers", regions: ["USA", "EUROPE", "JAPAN", "REMOTE"] as const, sponsorship: "Visa sponsorship available" },
    { name: "Tesla", slug: "tesla", sector: "Big Tech", industryCategory: "Automotive", headquarters: "Austin, TX", website: "https://tesla.com/careers", regions: ["USA", "EUROPE", "REMOTE"] as const, sponsorship: "Visa sponsorship for critical roles" },
    { name: "Goldman Sachs", slug: "goldman-sachs", sector: "Finance", industryCategory: "Financial Services", headquarters: "New York, NY", website: "https://goldmansachs.com/careers", regions: ["USA", "EUROPE", "JAPAN", "AUSTRALIA", "SINGAPORE"] as const, sponsorship: "Full visa sponsorship" },
    { name: "Citadel", slug: "citadel", sector: "Finance", industryCategory: "Hedge Fund", headquarters: "Chicago, IL", website: "https://citadel.com/careers", regions: ["USA", "EUROPE", "SINGAPORE"] as const, sponsorship: "Full visa sponsorship" },
    { name: "Jane Street", slug: "jane-street", sector: "Finance", industryCategory: "Prop Trading", headquarters: "New York, NY", website: "https://janestreet.com/careers", regions: ["USA", "EUROPE", "SINGAPORE"] as const, sponsorship: "Visa sponsorship available" },
    { name: "Bridgewater", slug: "bridgewater", sector: "Finance", industryCategory: "Hedge Fund", headquarters: "Westport, CT", website: "https://bridgewater.com/careers", regions: ["USA", "EUROPE"] as const, sponsorship: "Visa sponsorship" },
    { name: "Two Sigma", slug: "two-sigma", sector: "Finance", industryCategory: "Hedge Fund", headquarters: "New York, NY", website: "https://twosigma.com/careers", regions: ["USA", "EUROPE", "JAPAN"] as const, sponsorship: "Full visa sponsorship" },
    { name: "Insitro", slug: "insitro", sector: "Biotech", industryCategory: "Biotechnology", headquarters: "South San Francisco, CA", website: "https://insitro.com/careers", regions: ["USA"] as const, sponsorship: "Visa sponsorship for research roles" },
    { name: "23andMe", slug: "23andme", sector: "Biotech", industryCategory: "Genomics", headquarters: "Sunnyvale, CA", website: "https://23andme.com/careers", regions: ["USA"] as const, sponsorship: "Limited visa sponsorship" },
    { name: "Figma", slug: "figma", sector: "Big Tech", industryCategory: "Design Tools", headquarters: "San Francisco, CA", website: "https://figma.com/careers", regions: ["USA", "REMOTE"] as const, sponsorship: "Visa sponsorship available" },
    { name: "Databricks", slug: "databricks", sector: "Big Tech", industryCategory: "Data & AI", headquarters: "San Francisco, CA", website: "https://databricks.com/careers", regions: ["USA", "EUROPE", "REMOTE"] as const, sponsorship: "Full visa sponsorship" },
    { name: "Sony", slug: "sony", sector: "Big Tech", industryCategory: "Electronics", headquarters: "Tokyo, Japan", website: "https://sony.com/careers", regions: ["JAPAN", "USA", "EUROPE"] as const, sponsorship: "Visa sponsorship for Japan roles" },
    { name: "Canva", slug: "canva", sector: "Big Tech", industryCategory: "Design Tools", headquarters: "Sydney, Australia", website: "https://canva.com/careers", regions: ["AUSTRALIA", "USA", "REMOTE"] as const, sponsorship: "Visa sponsorship for key roles" },
    { name: "Palantir", slug: "palantir", sector: "Big Tech", industryCategory: "Data Analytics", headquarters: "Palo Alto, CA", website: "https://palantir.com/careers", regions: ["USA", "EUROPE", "AUSTRALIA"] as const, sponsorship: "Full visa sponsorship" },
    { name: "SAP", slug: "sap", sector: "Big Tech", industryCategory: "Enterprise Software", headquarters: "Walldorf, Germany", website: "https://sap.com/careers", regions: ["GERMANY", "EUROPE", "USA", "SINGAPORE", "REMOTE"] as const, sponsorship: "Full visa sponsorship for Germany" },
    { name: "Rivian", slug: "rivian", sector: "Big Tech", industryCategory: "Automotive", headquarters: "Irvine, CA", website: "https://rivian.com/careers", regions: ["USA", "REMOTE"] as const, sponsorship: "Limited visa sponsorship" },
    { name: "Atlassian", slug: "atlassian", sector: "Big Tech", industryCategory: "Enterprise Software", headquarters: "Sydney, Australia", website: "https://atlassian.com/careers", regions: ["AUSTRALIA", "USA", "EUROPE", "REMOTE"] as const, sponsorship: "Visa sponsorship available" },
    { name: "ByteDance", slug: "bytedance", sector: "Big Tech", industryCategory: "Social Media", headquarters: "Singapore", website: "https://bytedance.com/careers", regions: ["SINGAPORE", "USA", "EUROPE", "REMOTE"] as const, sponsorship: "Visa sponsorship for engineering roles" },
    { name: "Spotify", slug: "spotify", sector: "Big Tech", industryCategory: "Music Streaming", headquarters: "Stockholm, Sweden", website: "https://spotify.com/careers", regions: ["EUROPE", "USA", "REMOTE"] as const, sponsorship: "Visa sponsorship available" },
    { name: "Uber", slug: "uber", sector: "Big Tech", industryCategory: "Ride Sharing", headquarters: "San Francisco, CA", website: "https://uber.com/careers", regions: ["USA", "EUROPE", "AUSTRALIA", "REMOTE"] as const, sponsorship: "Full visa sponsorship" },
    { name: "Airbnb", slug: "airbnb", sector: "Big Tech", industryCategory: "Travel Tech", headquarters: "San Francisco, CA", website: "https://airbnb.com/careers", regions: ["USA", "EUROPE", "REMOTE"] as const, sponsorship: "Visa sponsorship for engineering" },
    { name: "Snowflake", slug: "snowflake", sector: "Big Tech", industryCategory: "Cloud Data", headquarters: "Bozeman, MT", website: "https://snowflake.com/careers", regions: ["USA", "EUROPE", "REMOTE"] as const, sponsorship: "Full visa sponsorship" },
    { name: "Coinbase", slug: "coinbase", sector: "Big Tech", industryCategory: "Cryptocurrency", headquarters: "Remote", website: "https://coinbase.com/careers", regions: ["USA", "EUROPE", "REMOTE"] as const, sponsorship: "Remote-first, US visa sponsorship" },
    { name: "DoorDash", slug: "doordash", sector: "Big Tech", industryCategory: "Logistics", headquarters: "San Francisco, CA", website: "https://doordash.com/careers", regions: ["USA", "EUROPE", "REMOTE"] as const, sponsorship: "Visa sponsorship available" },
    { name: "Pinterest", slug: "pinterest", sector: "Big Tech", industryCategory: "Social Media", headquarters: "San Francisco, CA", website: "https://pinterest.com/careers", regions: ["USA", "EUROPE", "REMOTE"] as const, sponsorship: "Limited visa sponsorship" },
    { name: "Slack", slug: "slack", sector: "Big Tech", industryCategory: "Enterprise Software", headquarters: "San Francisco, CA", website: "https://slack.com/careers", regions: ["USA", "EUROPE", "REMOTE"] as const, sponsorship: "Visa sponsorship available" },
  ];

  const companies = await Promise.all(
    companyDefs.map((c) =>
      prisma.company.create({
        data: {
          name: c.name, slug: c.slug,
          description: null,
          website: c.website,
          industryCategory: c.industryCategory, sector: c.sector,
          headquarters: c.headquarters, regions: c.regions as any,
          interviewStageCount: 4 + Math.floor(Math.random() * 3),
          typicalOfferTimeline: `${2 + Math.floor(Math.random() * 4)}-${4 + Math.floor(Math.random() * 4)} weeks`,
          sponsorshipPolicy: c.sponsorship,
        },
      })
    )
  );

  const now = new Date();
  const oppDefs: {
    companyIdx: number; title: string; track: "INTERNSHIP" | "RESEARCH" | "FELLOWSHIP" | "GRADUATE_PROGRAM" | "STUDENT_AMBASSADOR" | "SCHOLARSHIP" | "HACKATHON" | "OPEN_SOURCE" | "COMPETITION";
    domain: string; location: string; region: "USA" | "JAPAN" | "AUSTRALIA" | "GERMANY" | "SINGAPORE" | "EUROPE" | "REMOTE";
    visa: boolean; international: boolean; stipendMin: number; stipendMax: number;
    duration: number[]; deadlineDays: number; url: string; skills: string[]; matchScore: number;
  }[] = [
    // Google
    { companyIdx: 0, title: "Software Engineering Intern", track: "INTERNSHIP", domain: "Software Engineering", location: "Mountain View, CA", region: "USA", visa: true, international: true, stipendMin: 8000, stipendMax: 10000, duration: [3, 6], deadlineDays: 5, url: "https://careers.google.com/internships", skills: ["Python", "C++", "System Design"], matchScore: 94 },
    { companyIdx: 0, title: "ML Engineering Intern", track: "INTERNSHIP", domain: "Machine Learning", location: "Mountain View, CA", region: "USA", visa: true, international: true, stipendMin: 9000, stipendMax: 11000, duration: [6], deadlineDays: 18, url: "https://careers.google.com/internships", skills: ["Python", "PyTorch", "Machine Learning"], matchScore: 88 },
    { companyIdx: 0, title: "STEP Intern", track: "INTERNSHIP", domain: "Software Engineering", location: "Mountain View, CA", region: "USA", visa: true, international: true, stipendMin: 7000, stipendMax: 8000, duration: [3], deadlineDays: 45, url: "https://careers.google.com/step", skills: ["Python", "C++"], matchScore: 76 },
    { companyIdx: 0, title: "Research Intern (AI)", track: "RESEARCH", domain: "Artificial Intelligence", location: "Zurich, Switzerland", region: "EUROPE", visa: true, international: true, stipendMin: 8500, stipendMax: 10000, duration: [3, 6], deadlineDays: 30, url: "https://careers.google.com/research", skills: ["Python", "TensorFlow", "NLP", "Mathematics"], matchScore: 72 },

    // Meta
    { companyIdx: 1, title: "Data Science Intern", track: "INTERNSHIP", domain: "Data Science", location: "Menlo Park, CA", region: "USA", visa: true, international: true, stipendMin: 7500, stipendMax: 9500, duration: [3], deadlineDays: 50, url: "https://metacareers.com/internships", skills: ["Python", "SQL", "Statistics", "Machine Learning"], matchScore: 71 },
    { companyIdx: 1, title: "Software Engineering Intern", track: "INTERNSHIP", domain: "Software Engineering", location: "Menlo Park, CA", region: "USA", visa: true, international: true, stipendMin: 8000, stipendMax: 10000, duration: [3], deadlineDays: 40, url: "https://metacareers.com/internships", skills: ["Python", "C++", "React", "System Design"], matchScore: 85 },
    { companyIdx: 1, title: "AR/VR Research Intern", track: "RESEARCH", domain: "Computer Vision", location: "Redmond, WA", region: "USA", visa: true, international: true, stipendMin: 8500, stipendMax: 10500, duration: [3, 6], deadlineDays: 60, url: "https://metacareers.com/research", skills: ["Python", "PyTorch", "Computer Vision", "C++"], matchScore: 65 },

    // Apple
    { companyIdx: 2, title: "Systems Engineering Intern", track: "INTERNSHIP", domain: "Systems Engineering", location: "Cupertino, CA", region: "USA", visa: true, international: true, stipendMin: 7000, stipendMax: 9000, duration: [3, 6], deadlineDays: 35, url: "https://apple.com/jobs", skills: ["C++", "Swift", "Operating Systems", "Networking"], matchScore: 55 },
    { companyIdx: 2, title: "Machine Learning Intern", track: "INTERNSHIP", domain: "Machine Learning", location: "Cupertino, CA", region: "USA", visa: true, international: true, stipendMin: 7500, stipendMax: 9500, duration: [3], deadlineDays: 42, url: "https://apple.com/jobs", skills: ["Python", "PyTorch", "Swift", "Core ML"], matchScore: 68 },
    { companyIdx: 2, title: "AI Research Intern", track: "RESEARCH", domain: "Artificial Intelligence", location: "Cambridge, UK", region: "EUROPE", visa: true, international: true, stipendMin: 6000, stipendMax: 8000, duration: [6], deadlineDays: 55, url: "https://apple.com/research", skills: ["Python", "PyTorch", "NLP", "Speech Recognition"], matchScore: 70 },

    // Microsoft
    { companyIdx: 3, title: "Software Engineering Intern", track: "INTERNSHIP", domain: "Software Engineering", location: "Redmond, WA", region: "USA", visa: true, international: true, stipendMin: 7200, stipendMax: 9200, duration: [3], deadlineDays: 38, url: "https://careers.microsoft.com/internships", skills: ["C#", "Python", "Azure", "System Design"], matchScore: 80 },
    { companyIdx: 3, title: "Research Intern (FATE)", track: "RESEARCH", domain: "AI Ethics", location: "New York, NY", region: "USA", visa: true, international: true, stipendMin: 7800, stipendMax: 9800, duration: [3, 6], deadlineDays: 65, url: "https://careers.microsoft.com/research", skills: ["Python", "Statistics", "Social Science", "Ethics"], matchScore: 45 },

    // OpenAI
    { companyIdx: 4, title: "AI Research Residency", track: "FELLOWSHIP", domain: "Artificial Intelligence", location: "San Francisco, CA", region: "USA", visa: true, international: true, stipendMin: 10000, stipendMax: 12000, duration: [6, 12], deadlineDays: 34, url: "https://openai.com/careers/residency", skills: ["Python", "PyTorch", "Machine Learning", "Mathematics"], matchScore: 82 },
    { companyIdx: 4, title: "Safety Systems Intern", track: "INTERNSHIP", domain: "AI Safety", location: "San Francisco, CA", region: "USA", visa: true, international: true, stipendMin: 9000, stipendMax: 11000, duration: [3, 6], deadlineDays: 25, url: "https://openai.com/careers", skills: ["Python", "PyTorch", "Security", "Distributed Systems"], matchScore: 60 },

    // Stripe
    { companyIdx: 5, title: "Backend Engineering Intern", track: "INTERNSHIP", domain: "Backend Engineering", location: "Remote", region: "REMOTE", visa: false, international: false, stipendMin: 7000, stipendMax: 8500, duration: [3, 6], deadlineDays: 60, url: "https://stripe.com/jobs/internships", skills: ["Python", "SQL", "System Design", "Docker"], matchScore: 85 },
    { companyIdx: 5, title: "Data Engineering Intern", track: "INTERNSHIP", domain: "Data Engineering", location: "San Francisco, CA", region: "USA", visa: true, international: true, stipendMin: 7500, stipendMax: 9500, duration: [3, 6], deadlineDays: 28, url: "https://stripe.com/jobs/internships", skills: ["Python", "SQL", "Kubernetes", "Airflow"], matchScore: 91 },

    // Netflix
    { companyIdx: 6, title: "ML Platform Intern", track: "INTERNSHIP", domain: "Machine Learning", location: "Los Gatos, CA", region: "USA", visa: true, international: true, stipendMin: 8000, stipendMax: 11000, duration: [3], deadlineDays: 55, url: "https://netflix.com/careers", skills: ["Python", "PyTorch", "Kubernetes", "AWS", "MLOps"], matchScore: 73 },

    // Amazon
    { companyIdx: 7, title: "SDE Intern", track: "INTERNSHIP", domain: "Software Engineering", location: "Seattle, WA", region: "USA", visa: true, international: true, stipendMin: 7000, stipendMax: 9000, duration: [3], deadlineDays: 22, url: "https://amazon.jobs/internships", skills: ["Java", "Python", "Algorithms", "System Design"], matchScore: 83 },
    { companyIdx: 7, title: "Applied Science Intern", track: "RESEARCH", domain: "Machine Learning", location: "Palo Alto, CA", region: "USA", visa: true, international: true, stipendMin: 8000, stipendMax: 10000, duration: [3, 6], deadlineDays: 48, url: "https://amazon.jobs/research", skills: ["Python", "PyTorch", "NLP", "Computer Vision", "Statistics"], matchScore: 75 },
    { companyIdx: 7, title: "AWS Solutions Architect Intern", track: "INTERNSHIP", domain: "Cloud Computing", location: "Sydney, Australia", region: "AUSTRALIA", visa: true, international: true, stipendMin: 6500, stipendMax: 8000, duration: [3], deadlineDays: 70, url: "https://amazon.jobs/internships", skills: ["AWS", "Linux", "Networking", "Python"], matchScore: 58 },

    // Nvidia
    { companyIdx: 8, title: "CUDA Engineering Intern", track: "INTERNSHIP", domain: "GPU Computing", location: "Santa Clara, CA", region: "USA", visa: true, international: true, stipendMin: 7500, stipendMax: 9500, duration: [3, 6], deadlineDays: 32, url: "https://nvidia.com/careers", skills: ["C++", "CUDA", "Parallel Computing", "Python"], matchScore: 62 },
    { companyIdx: 8, title: "Deep Learning Intern", track: "INTERNSHIP", domain: "Deep Learning", location: "Santa Clara, CA", region: "USA", visa: true, international: true, stipendMin: 8000, stipendMax: 10000, duration: [3], deadlineDays: 44, url: "https://nvidia.com/careers", skills: ["Python", "PyTorch", "TensorFlow", "CUDA"], matchScore: 77 },

    // Tesla
    { companyIdx: 9, title: "Autopilot Software Intern", track: "INTERNSHIP", domain: "Autonomous Driving", location: "Palo Alto, CA", region: "USA", visa: true, international: true, stipendMin: 6500, stipendMax: 8500, duration: [3, 6], deadlineDays: 15, url: "https://tesla.com/careers", skills: ["C++", "Python", "Computer Vision", "ROS"], matchScore: 52 },
    { companyIdx: 9, title: "Energy Software Intern", track: "INTERNSHIP", domain: "Energy Systems", location: "Austin, TX", region: "USA", visa: false, international: true, stipendMin: 6000, stipendMax: 7500, duration: [3], deadlineDays: 75, url: "https://tesla.com/careers", skills: ["Python", "SQL", "IoT", "Embedded Systems"], matchScore: 48 },

    // Goldman Sachs
    { companyIdx: 10, title: "Summer Analyst (Engineering)", track: "GRADUATE_PROGRAM", domain: "Financial Engineering", location: "New York, NY", region: "USA", visa: true, international: true, stipendMin: 8500, stipendMax: 10000, duration: [3], deadlineDays: 12, url: "https://goldmansachs.com/careers", skills: ["Python", "Java", "SQL", "Financial Markets"], matchScore: 67 },
    { companyIdx: 10, title: "Quantitative Strategies Intern", track: "INTERNSHIP", domain: "Quantitative Finance", location: "London, UK", region: "EUROPE", visa: true, international: true, stipendMin: 7000, stipendMax: 9000, duration: [3, 6], deadlineDays: 40, url: "https://goldmansachs.com/careers", skills: ["Python", "C++", "Statistics", "Machine Learning"], matchScore: 63 },

    // Citadel
    { companyIdx: 11, title: "Quantitative Research Intern", track: "INTERNSHIP", domain: "Quantitative Finance", location: "Chicago, IL", region: "USA", visa: true, international: true, stipendMin: 12000, stipendMax: 16000, duration: [3], deadlineDays: 15, url: "https://citadel.com/careers", skills: ["Python", "C++", "Statistics", "Machine Learning", "Finance"], matchScore: 45 },
    { companyIdx: 11, title: "Software Engineering Intern", track: "INTERNSHIP", domain: "Software Engineering", location: "New York, NY", region: "USA", visa: true, international: true, stipendMin: 11000, stipendMax: 14000, duration: [3], deadlineDays: 20, url: "https://citadel.com/careers", skills: ["C++", "Python", "System Design", "Distributed Systems"], matchScore: 50 },

    // Jane Street
    { companyIdx: 12, title: "Quantitative Trader Intern", track: "INTERNSHIP", domain: "Quantitative Finance", location: "New York, NY", region: "USA", visa: true, international: true, stipendMin: 13000, stipendMax: 17000, duration: [3], deadlineDays: 10, url: "https://janestreet.com/careers", skills: ["Python", "OCaml", "Statistics", "Game Theory"], matchScore: 40 },
    { companyIdx: 12, title: "Software Engineering Intern", track: "INTERNSHIP", domain: "Software Engineering", location: "London, UK", region: "EUROPE", visa: true, international: true, stipendMin: 10000, stipendMax: 13000, duration: [3], deadlineDays: 25, url: "https://janestreet.com/careers", skills: ["OCaml", "Python", "C++", "System Design"], matchScore: 48 },

    // Bridgewater
    { companyIdx: 13, title: "Investment Research Intern", track: "INTERNSHIP", domain: "Investment Research", location: "Westport, CT", region: "USA", visa: true, international: true, stipendMin: 7000, stipendMax: 9000, duration: [3], deadlineDays: 30, url: "https://bridgewater.com/careers", skills: ["Python", "Statistics", "Economics", "Data Analysis"], matchScore: 52 },

    // Two Sigma
    { companyIdx: 14, title: "Quantitative Research Intern", track: "INTERNSHIP", domain: "Quantitative Finance", location: "New York, NY", region: "USA", visa: true, international: true, stipendMin: 11000, stipendMax: 14000, duration: [3], deadlineDays: 22, url: "https://twosigma.com/careers", skills: ["Python", "C++", "Machine Learning", "Statistics"], matchScore: 58 },
    { companyIdx: 14, title: "Data Science Intern", track: "INTERNSHIP", domain: "Data Science", location: "New York, NY", region: "USA", visa: true, international: true, stipendMin: 9500, stipendMax: 12000, duration: [3], deadlineDays: 35, url: "https://twosigma.com/careers", skills: ["Python", "SQL", "Machine Learning", "Data Visualization"], matchScore: 65 },

    // Insitro
    { companyIdx: 15, title: "Bioinformatics Research Intern", track: "RESEARCH", domain: "Bioinformatics", location: "South San Francisco, CA", region: "USA", visa: true, international: true, stipendMin: 5000, stipendMax: 7000, duration: [6], deadlineDays: 20, url: "https://insitro.com/careers", skills: ["Python", "R", "Genomics", "Machine Learning", "Statistics"], matchScore: 65 },
    { companyIdx: 15, title: "Computational Chemistry Intern", track: "RESEARCH", domain: "Computational Chemistry", location: "South San Francisco, CA", region: "USA", visa: true, international: true, stipendMin: 5500, stipendMax: 7500, duration: [3, 6], deadlineDays: 60, url: "https://insitro.com/careers", skills: ["Python", "Chemistry", "Deep Learning", "Molecular Dynamics"], matchScore: 38 },

    // 23andMe
    { companyIdx: 16, title: "Computational Biology Intern", track: "RESEARCH", domain: "Computational Biology", location: "Sunnyvale, CA", region: "USA", visa: true, international: true, stipendMin: 5500, stipendMax: 7500, duration: [3, 6], deadlineDays: 70, url: "https://23andme.com/careers", skills: ["Python", "R", "Genetics", "Statistics", "Machine Learning"], matchScore: 60 },

    // Figma
    { companyIdx: 17, title: "Frontend Engineering Intern", track: "INTERNSHIP", domain: "Frontend", location: "San Francisco, CA", region: "USA", visa: true, international: true, stipendMin: 6500, stipendMax: 8500, duration: [3], deadlineDays: 40, url: "https://figma.com/careers", skills: ["TypeScript", "React", "WebGL", "CSS", "Design Systems"], matchScore: 88 },
    { companyIdx: 17, title: "Design Engineering Intern", track: "INTERNSHIP", domain: "Design Engineering", location: "San Francisco, CA", region: "USA", visa: true, international: true, stipendMin: 6500, stipendMax: 8500, duration: [3], deadlineDays: 45, url: "https://figma.com/careers", skills: ["TypeScript", "React", "Figma Plugin API", "CSS"], matchScore: 78 },

    // Databricks
    { companyIdx: 18, title: "Software Engineering Intern", track: "INTERNSHIP", domain: "Data Platform", location: "San Francisco, CA", region: "USA", visa: true, international: true, stipendMin: 7500, stipendMax: 9500, duration: [3], deadlineDays: 50, url: "https://databricks.com/careers", skills: ["Scala", "Python", "Spark", "SQL", "System Design"], matchScore: 70 },
    { companyIdx: 18, title: "ML Research Intern", track: "RESEARCH", domain: "Machine Learning", location: "San Francisco, CA", region: "USA", visa: true, international: true, stipendMin: 8500, stipendMax: 10500, duration: [3, 6], deadlineDays: 65, url: "https://databricks.com/research", skills: ["Python", "PyTorch", "MLOps", "Spark", "Statistics"], matchScore: 72 },

    // Sony
    { companyIdx: 19, title: "AI Research Intern", track: "RESEARCH", domain: "Artificial Intelligence", location: "Tokyo, Japan", region: "JAPAN", visa: true, international: true, stipendMin: 4000, stipendMax: 5500, duration: [3, 6], deadlineDays: 55, url: "https://sony.com/careers", skills: ["Python", "PyTorch", "Computer Vision", "Japanese"], matchScore: 44 },
    { companyIdx: 19, title: "Software Engineering Intern", track: "INTERNSHIP", domain: "Embedded Systems", location: "Tokyo, Japan", region: "JAPAN", visa: true, international: true, stipendMin: 3500, stipendMax: 5000, duration: [3], deadlineDays: 80, url: "https://sony.com/careers", skills: ["C++", "Embedded C", "Linux", "Japanese"], matchScore: 32 },

    // Canva
    { companyIdx: 20, title: "Frontend Engineering Intern", track: "INTERNSHIP", domain: "Frontend", location: "Sydney, Australia", region: "AUSTRALIA", visa: true, international: true, stipendMin: 5000, stipendMax: 6500, duration: [3], deadlineDays: 55, url: "https://canva.com/careers", skills: ["TypeScript", "React", "GraphQL", "CSS"], matchScore: 82 },
    { companyIdx: 20, title: "Backend Engineering Intern", track: "INTERNSHIP", domain: "Backend Engineering", location: "Sydney, Australia", region: "AUSTRALIA", visa: true, international: true, stipendMin: 5000, stipendMax: 6500, duration: [3], deadlineDays: 60, url: "https://canva.com/careers", skills: ["Java", "Python", "AWS", "PostgreSQL"], matchScore: 76 },

    // Palantir
    { companyIdx: 21, title: "Software Engineering Intern", track: "INTERNSHIP", domain: "Software Engineering", location: "Palo Alto, CA", region: "USA", visa: true, international: true, stipendMin: 8000, stipendMax: 10000, duration: [3], deadlineDays: 28, url: "https://palantir.com/careers", skills: ["Java", "TypeScript", "Python", "Distributed Systems", "System Design"], matchScore: 68 },
    { companyIdx: 21, title: "Deployment Strategist Intern", track: "INTERNSHIP", domain: "Consulting", location: "London, UK", region: "EUROPE", visa: true, international: true, stipendMin: 7000, stipendMax: 9000, duration: [3], deadlineDays: 45, url: "https://palantir.com/careers", skills: ["Python", "SQL", "Data Analysis", "Communication"], matchScore: 55 },

    // SAP
    { companyIdx: 22, title: "Cloud Engineering Intern", track: "INTERNSHIP", domain: "Cloud Computing", location: "Walldorf, Germany", region: "GERMANY", visa: true, international: true, stipendMin: 3000, stipendMax: 4000, duration: [3, 6], deadlineDays: 65, url: "https://sap.com/careers", skills: ["Java", "Cloud Foundry", "Kubernetes", "SAP HANA"], matchScore: 42 },
    { companyIdx: 22, title: "AI Research Intern", track: "RESEARCH", domain: "Artificial Intelligence", location: "Berlin, Germany", region: "GERMANY", visa: true, international: true, stipendMin: 3500, stipendMax: 4500, duration: [3, 6], deadlineDays: 70, url: "https://sap.com/research", skills: ["Python", "PyTorch", "NLP", "German"], matchScore: 50 },

    // Rivian
    { companyIdx: 23, title: "Embedded Software Intern", track: "INTERNSHIP", domain: "Embedded Systems", location: "Irvine, CA", region: "USA", visa: false, international: true, stipendMin: 5500, stipendMax: 7000, duration: [3], deadlineDays: 42, url: "https://rivian.com/careers", skills: ["C", "C++", "Embedded Linux", "CAN Bus"], matchScore: 35 },
    { companyIdx: 23, title: "Battery Software Intern", track: "INTERNSHIP", domain: "Energy Systems", location: "Palo Alto, CA", region: "USA", visa: false, international: true, stipendMin: 5500, stipendMax: 7000, duration: [3], deadlineDays: 50, url: "https://rivian.com/careers", skills: ["Python", "MATLAB", "Control Systems", "Battery Technology"], matchScore: 30 },

    // Atlassian
    { companyIdx: 24, title: "Software Engineering Intern", track: "INTERNSHIP", domain: "Software Engineering", location: "Sydney, Australia", region: "AUSTRALIA", visa: true, international: true, stipendMin: 5000, stipendMax: 6500, duration: [3], deadlineDays: 58, url: "https://atlassian.com/careers", skills: ["Java", "Python", "React", "AWS", "System Design"], matchScore: 78 },

    // ByteDance
    { companyIdx: 25, title: "Software Engineering Intern", track: "INTERNSHIP", domain: "Software Engineering", location: "Singapore", region: "SINGAPORE", visa: true, international: true, stipendMin: 5000, stipendMax: 7000, duration: [3, 6], deadlineDays: 40, url: "https://bytedance.com/careers", skills: ["Python", "Go", "React", "System Design"], matchScore: 72 },
    { companyIdx: 25, title: "ML Research Intern", track: "RESEARCH", domain: "Machine Learning", location: "San Jose, CA", region: "USA", visa: true, international: true, stipendMin: 8000, stipendMax: 10000, duration: [3, 6], deadlineDays: 35, url: "https://bytedance.com/research", skills: ["Python", "PyTorch", "NLP", "Recommendation Systems"], matchScore: 68 },

    // Spotify
    { companyIdx: 26, title: "Backend Engineering Intern", track: "INTERNSHIP", domain: "Backend Engineering", location: "Stockholm, Sweden", region: "EUROPE", visa: true, international: true, stipendMin: 4000, stipendMax: 5500, duration: [3, 6], deadlineDays: 55, url: "https://spotify.com/careers", skills: ["Java", "Python", "Kubernetes", "System Design"], matchScore: 70 },
    { companyIdx: 26, title: "Data Science Intern", track: "INTERNSHIP", domain: "Data Science", location: "New York, NY", region: "USA", visa: true, international: true, stipendMin: 7000, stipendMax: 9000, duration: [3], deadlineDays: 45, url: "https://spotify.com/careers", skills: ["Python", "SQL", "Statistics", "Machine Learning"], matchScore: 66 },

    // Uber
    { companyIdx: 27, title: "Software Engineering Intern", track: "INTERNSHIP", domain: "Software Engineering", location: "San Francisco, CA", region: "USA", visa: true, international: true, stipendMin: 7500, stipendMax: 9500, duration: [3], deadlineDays: 30, url: "https://uber.com/careers", skills: ["Python", "Go", "Java", "Distributed Systems"], matchScore: 74 },
    { companyIdx: 27, title: "ML Engineering Intern", track: "INTERNSHIP", domain: "Machine Learning", location: "Toronto, Canada", region: "USA", visa: true, international: true, stipendMin: 7000, stipendMax: 9000, duration: [3], deadlineDays: 48, url: "https://uber.com/careers", skills: ["Python", "PyTorch", "Spark", "MLOps"], matchScore: 69 },

    // Airbnb
    { companyIdx: 28, title: "Software Engineering Intern", track: "INTERNSHIP", domain: "Software Engineering", location: "San Francisco, CA", region: "USA", visa: true, international: true, stipendMin: 8000, stipendMax: 10000, duration: [3], deadlineDays: 52, url: "https://airbnb.com/careers", skills: ["React", "TypeScript", "Ruby on Rails", "System Design"], matchScore: 80 },

    // Snowflake
    { companyIdx: 29, title: "Software Engineering Intern", track: "INTERNSHIP", domain: "Cloud Data", location: "San Mateo, CA", region: "USA", visa: true, international: true, stipendMin: 7500, stipendMax: 9500, duration: [3], deadlineDays: 38, url: "https://snowflake.com/careers", skills: ["Java", "SQL", "Python", "Distributed Systems"], matchScore: 72 },

    // Coinbase
    { companyIdx: 30, title: "Software Engineering Intern", track: "INTERNSHIP", domain: "Blockchain", location: "Remote", region: "REMOTE", visa: false, international: true, stipendMin: 7000, stipendMax: 9000, duration: [3], deadlineDays: 42, url: "https://coinbase.com/careers", skills: ["Go", "Solidity", "Python", "Blockchain"], matchScore: 54 },

    // DoorDash
    { companyIdx: 31, title: "Software Engineering Intern", track: "INTERNSHIP", domain: "Software Engineering", location: "San Francisco, CA", region: "USA", visa: true, international: true, stipendMin: 7000, stipendMax: 8500, duration: [3], deadlineDays: 48, url: "https://doordash.com/careers", skills: ["Python", "Java", "Kotlin", "System Design"], matchScore: 68 },

    // Pinterest
    { companyIdx: 32, title: "Software Engineering Intern", track: "INTERNSHIP", domain: "Software Engineering", location: "San Francisco, CA", region: "USA", visa: true, international: true, stipendMin: 7000, stipendMax: 8500, duration: [3], deadlineDays: 55, url: "https://pinterest.com/careers", skills: ["Python", "React", "Java", "System Design"], matchScore: 64 },

    // Slack
    { companyIdx: 33, title: "Frontend Engineering Intern", track: "INTERNSHIP", domain: "Frontend", location: "San Francisco, CA", region: "USA", visa: true, international: true, stipendMin: 6500, stipendMax: 8000, duration: [3], deadlineDays: 60, url: "https://slack.com/careers", skills: ["TypeScript", "React", "GraphQL", "CSS"], matchScore: 76 },
  ];

  for (const opp of oppDefs) {
    const company = companies[opp.companyIdx];
    const deadline = new Date(now.getTime() + opp.deadlineDays * 24 * 60 * 60 * 1000);
    const daysRemaining = Math.max(0, Math.ceil((deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
    const priorityScore = Math.round(0.50 * (1 - daysRemaining / 90) * 100 + 0.30 * (opp.matchScore ?? 50) + 0.20 * 50);
    let closingStatus: "GREEN" | "YELLOW" | "RED" = "GREEN";
    if (daysRemaining <= 7 && priorityScore >= 75) closingStatus = "RED";
    else if (daysRemaining <= 21 && priorityScore >= 50) closingStatus = "YELLOW";

    await prisma.opportunity.create({
      data: {
        companyId: company.id,
        title: opp.title,
        slug: `${company.slug}-${opp.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
        track: opp.track,
        domain: opp.domain,
        location: opp.location,
        region: opp.region,
        visaSponsorship: opp.visa,
        internationalFriendly: opp.international,
        stipendMin: opp.stipendMin,
        stipendMax: opp.stipendMax,
        currency: "USD",
        durationMonths: opp.duration,
        applicationDeadline: deadline,
        startDate: new Date(now.getTime() + (90 + Math.floor(Math.random() * 60)) * 24 * 60 * 60 * 1000),
        url: opp.url,
        description: null,
        skillsRequired: opp.skills,
        matchScore: opp.matchScore,
        daysRemaining,
        closingStatus,
        priorityScore: Math.round(Math.min(100, Math.max(0, priorityScore))),
        isActive: true,
      },
    });
  }

  // ── Applications ──
  const allOpps = await prisma.opportunity.findMany({ take: 8, orderBy: { matchScore: "desc" } });
  if (allOpps.length >= 8) {
    await prisma.applicationTracker.create({ data: { userId: user.id, opportunityId: allOpps[0].id, status: "APPLIED", notes: "Completed OA, waiting for interview", appliedAt: new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000) } });
    await prisma.applicationTracker.create({ data: { userId: user.id, opportunityId: allOpps[1].id, status: "INTERESTED", notes: "Need to tailor resume for ML focus" } });
    await prisma.applicationTracker.create({ data: { userId: user.id, opportunityId: allOpps[2].id, status: "OFFER", notes: "Received verbal offer, negotiating start date", appliedAt: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000), offerReceivedAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000) } });
    await prisma.applicationTracker.create({ data: { userId: user.id, opportunityId: allOpps[3].id, status: "TECHNICAL_INTERVIEW", notes: "Phone screen passed, onsites next week", appliedAt: new Date(now.getTime() - 21 * 24 * 60 * 60 * 1000), technicalInterviewAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000) } });
    await prisma.applicationTracker.create({ data: { userId: user.id, opportunityId: allOpps[4].id, status: "RESUME_SCREENING", notes: "Under review by hiring committee" } });
    await prisma.applicationTracker.create({ data: { userId: user.id, opportunityId: allOpps[5].id, status: "ONLINE_ASSESSMENT", notes: "HackerRank due next week", appliedAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000) } });
    await prisma.applicationTracker.create({ data: { userId: user.id, opportunityId: allOpps[6].id, status: "REJECTED", notes: "Position filled internally", rejectedAt: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000) } });
  }

  const companyCount = await prisma.company.count();
  const oppCount = await prisma.opportunity.count();
  const appCount = await prisma.applicationTracker.count();
  console.log(`✅ Seed complete: 1 user, ${skillData.length} skills, ${companyCount} companies, ${oppCount} opportunities, ${appCount} applications`);
}

main()
  .catch((e) => { console.error("Seed error:", e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
