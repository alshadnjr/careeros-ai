import { NextRequest } from "next/server";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { getAuthenticatedUserId, handleApiError, AuthError } from "@/lib/auth/middleware";

// ── Risk Engine Logic ──

type ClosingStatus = "GREEN" | "YELLOW" | "RED";

function computeRiskEngine(deadline: Date, matchScore: number | null, submissionVelocity: number | null) {
  const now = new Date();
  const daysRemaining = Math.max(0, Math.ceil((deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
  const deadlineWindow = 90;
  const velocity = submissionVelocity ?? 0;
  const expectedVelocity = 0.5;

  const priorityScore = Math.min(
    100,
    Math.max(
      0,
      0.50 * (1 - daysRemaining / deadlineWindow) * 100 +
      0.30 * (matchScore ?? 0) +
      0.20 * (velocity / Math.max(expectedVelocity, 0.01)) * 100
    )
  );

  let closingStatus: ClosingStatus = "GREEN";
  if (daysRemaining <= 7 && priorityScore >= 75) {
    closingStatus = "RED";
  } else if (daysRemaining <= 21 && priorityScore >= 50) {
    closingStatus = "YELLOW";
  }

  return { daysRemaining, priorityScore: Math.round(priorityScore * 100) / 100, closingStatus };
}

// ── Query Parameter Parsing ──

function parseOptionalString(value: string | null): string | undefined {
  return value ?? undefined;
}

function parseOptionalStringArray(value: string | null): string[] | undefined {
  if (!value) return undefined;
  const arr = value.split(",").map((s) => s.trim()).filter(Boolean);
  return arr.length > 0 ? arr : undefined;
}

function parseOptionalNumberArray(value: string | null): number[] | undefined {
  if (!value) return undefined;
  const arr = value.split(",").map(Number).filter((n) => !isNaN(n));
  return arr.length > 0 ? arr : undefined;
}

function parseOptionalBoolean(value: string | null): boolean | undefined {
  if (value === "true") return true;
  if (value === "false") return false;
  return undefined;
}

function parseOptionalNumber(value: string | null): number | undefined {
  if (value === null || value === undefined) return undefined;
  const n = Number(value);
  return isNaN(n) ? undefined : n;
}

function parseOptionalDate(value: string | null): Date | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  return isNaN(d.getTime()) ? undefined : d;
}

// ── Sort Field Mapping ──

const SORT_FIELD_MAP: Record<string, string> = {
  matchScore: "matchScore",
  applicationDeadline: "applicationDeadline",
  stipendMax: "stipendMax",
  daysRemaining: "daysRemaining",
  createdAt: "createdAt",
  priorityScore: "priorityScore",
  title: "title",
};

// ── GET Handler ──

export async function GET(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId(request);
    const { searchParams } = new URL(request.url);

    // Pagination
    const page = Math.max(1, parseOptionalNumber(searchParams.get("page")) ?? 1);
    const limit = Math.min(100, Math.max(1, parseOptionalNumber(searchParams.get("limit")) ?? 20));
    const skip = (page - 1) * limit;

    // Build where clause
    const where: Prisma.OpportunityWhereInput = {};

    // Default to active only
    const showAll = searchParams.get("showAll");
    if (showAll !== "true") {
      where.isActive = true;
    }

    // Full-text search on title
    const search = parseOptionalString(searchParams.get("search"));
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    // Track filter (enum)
    const tracks = parseOptionalStringArray(searchParams.get("track"));
    if (tracks) {
      where.track = { in: tracks as Prisma.EnumOpportunityTrackFilter["in"] };
    }

    // Domain filter
    const domains = parseOptionalStringArray(searchParams.get("domain"));
    if (domains) {
      where.domain = { in: domains };
    }

    // Region filter (enum)
    const regions = parseOptionalStringArray(searchParams.get("region"));
    if (regions) {
      where.region = { in: regions as Prisma.EnumGeographicZoneFilter["in"] };
    }

    // Company filter
    const companyIds = parseOptionalStringArray(searchParams.get("companyId"));
    if (companyIds) {
      where.companyId = { in: companyIds };
    }

    // Visa & international filters
    const visaSponsorship = parseOptionalBoolean(searchParams.get("visaSponsorship"));
    if (visaSponsorship !== undefined) {
      where.visaSponsorship = visaSponsorship;
    }

    const internationalFriendly = parseOptionalBoolean(searchParams.get("internationalFriendly"));
    if (internationalFriendly !== undefined) {
      where.internationalFriendly = internationalFriendly;
    }

    // Closing status filter
    const closingStatuses = parseOptionalStringArray(searchParams.get("closingStatus"));
    if (closingStatuses) {
      where.closingStatus = { in: closingStatuses as Prisma.EnumClosingStatusFilter["in"] };
    }

    // Match score range
    const matchScoreMin = parseOptionalNumber(searchParams.get("matchScoreMin"));
    const matchScoreMax = parseOptionalNumber(searchParams.get("matchScoreMax"));
    if (matchScoreMin !== undefined || matchScoreMax !== undefined) {
      where.matchScore = {};
      if (matchScoreMin !== undefined) where.matchScore.gte = matchScoreMin;
      if (matchScoreMax !== undefined) where.matchScore.lte = matchScoreMax;
    }

    // Stipend range
    const stipendMin = parseOptionalNumber(searchParams.get("stipendMin"));
    const stipendMax = parseOptionalNumber(searchParams.get("stipendMax"));
    if (stipendMin !== undefined || stipendMax !== undefined) {
      where.stipendMax = {};
      if (stipendMin !== undefined) where.stipendMax.gte = stipendMin;
      if (stipendMax !== undefined) where.stipendMax.lte = stipendMax;
    }

    // Deadline range
    const deadlineBefore = parseOptionalDate(searchParams.get("deadlineBefore"));
    const deadlineAfter = parseOptionalDate(searchParams.get("deadlineAfter"));
    if (deadlineBefore !== undefined || deadlineAfter !== undefined) {
      where.applicationDeadline = {};
      if (deadlineBefore !== undefined) where.applicationDeadline.lte = deadlineBefore;
      if (deadlineAfter !== undefined) where.applicationDeadline.gte = deadlineAfter;
    }

    // Duration months (array contains any)
    const durationMonths = parseOptionalNumberArray(searchParams.get("durationMonths"));
    if (durationMonths) {
      where.durationMonths = { hasSome: durationMonths };
    }

    // Skills required (array contains all)
    const skillsRequired = parseOptionalStringArray(searchParams.get("skillsRequired"));
    if (skillsRequired) {
      where.skillsRequired = { hasEvery: skillsRequired };
    }

    // Remote status
    const isRemote = parseOptionalBoolean(searchParams.get("isRemote"));
    if (isRemote !== undefined) {
      where.isRemote = isRemote;
    }

    // Days remaining — we filter in-memory after fetching since it's computed
    const daysRemainingMin = parseOptionalNumber(searchParams.get("daysRemainingMin"));
    const daysRemainingMax = parseOptionalNumber(searchParams.get("daysRemainingMax"));

    // Build orderBy
    const sortByRaw = parseOptionalString(searchParams.get("sortBy")) ?? "matchScore";
    const sortBy = SORT_FIELD_MAP[sortByRaw] ?? "matchScore";
    const sortOrder = searchParams.get("sortOrder") === "asc" ? "asc" : ("desc" as const);

    const orderBy: Prisma.OpportunityOrderByWithRelationInput[] = [];

    // If sorting by matchScore, prioritize items with matchScore first, then fall back
    if (sortByRaw === "daysRemaining") {
      orderBy.push({ applicationDeadline: sortOrder });
    } else {
      orderBy.push({ [sortBy]: sortOrder });
    }
    orderBy.push({ createdAt: "desc" });

    // Execute query
    const [total, rawOpportunities] = await Promise.all([
      db.opportunity.count({ where }),
      db.opportunity.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        include: {
          company: {
            select: {
              id: true,
              name: true,
              slug: true,
              logoUrl: true,
              industryCategory: true,
            },
          },
        },
      }),
    ]);

    // Fetch user's application statuses for these opportunities
    const userApps = await db.applicationTracker.findMany({
      where: { userId, opportunityId: { in: rawOpportunities.map((o) => o.id) } },
      select: { opportunityId: true, status: true },
    });
    const appStatusMap = new Map(userApps.map((a) => [a.opportunityId, a.status]));

    // Apply risk engine + daysRemaining filter in-memory
    let opportunities = rawOpportunities.map((opp) => {
      const risk = computeRiskEngine(
        opp.applicationDeadline,
        opp.matchScore?.toNumber() ?? null,
        opp.submissionVelocity
      );

      return {
        ...opp,
        matchScore: opp.matchScore?.toNumber() ?? null,
        stipendMin: opp.stipendMin?.toNumber() ?? null,
        stipendMax: opp.stipendMax?.toNumber() ?? null,
        priorityScore: opp.priorityScore?.toNumber() ?? risk.priorityScore,
        daysRemaining: risk.daysRemaining,
        closingStatus: risk.closingStatus as ClosingStatus,
        applicationStatus: appStatusMap.get(opp.id) ?? null,
      };
    });

    // Apply days remaining filter in-memory
    if (daysRemainingMin !== undefined) {
      opportunities = opportunities.filter((o) => o.daysRemaining >= daysRemainingMin!);
    }
    if (daysRemainingMax !== undefined) {
      opportunities = opportunities.filter((o) => o.daysRemaining <= daysRemainingMax!);
    }

    return Response.json({
      success: true,
      data: { opportunities },
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}

// ── POST Handler (manual opportunity creation) ──

export async function POST(request: NextRequest) {
  try {
    await getAuthenticatedUserId(request);
    const body = await request.json();

    const {
      companyId,
      title,
      track,
      domain,
      location,
      country,
      region,
      isRemote,
      visaSponsorship,
      internationalFriendly,
      stipendMin,
      stipendMax,
      currency,
      stipendPeriod,
      durationMonths,
      applicationDeadline,
      startDate,
      url,
      description,
      requirements,
      skillsRequired,
      benefits,
    } = body;

    if (!companyId || !title || !track || !region || !applicationDeadline || !url) {
      return Response.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Missing required fields: companyId, title, track, region, applicationDeadline, url",
          },
        },
        { status: 400 }
      );
    }

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 200)
      + "-" + Date.now();

    const existingCompany = await db.company.findUnique({
      where: { id: companyId },
    });
    if (!existingCompany) {
      return Response.json(
        {
          success: false,
          error: { code: "NOT_FOUND", message: "Company not found" },
        },
        { status: 404 }
      );
    }

    const deadlineDate = new Date(applicationDeadline);
    if (isNaN(deadlineDate.getTime()) || deadlineDate <= new Date()) {
      return Response.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "applicationDeadline must be a valid future date",
          },
        },
        { status: 400 }
      );
    }

    const risk = computeRiskEngine(deadlineDate, null, null);

    const opportunity = await db.opportunity.create({
      data: {
        companyId,
        title,
        slug,
        track,
        domain: domain ?? null,
        location: location ?? null,
        country: country ?? null,
        region,
        isRemote: isRemote ?? false,
        visaSponsorship: visaSponsorship ?? false,
        internationalFriendly: internationalFriendly ?? false,
        stipendMin: stipendMin ?? null,
        stipendMax: stipendMax ?? null,
        currency: currency ?? null,
        stipendPeriod: stipendPeriod ?? null,
        durationMonths: durationMonths ?? [],
        applicationDeadline: deadlineDate,
        startDate: startDate ? new Date(startDate) : null,
        url,
        description: description ?? null,
        requirements: requirements ?? [],
        skillsRequired: skillsRequired ?? [],
        benefits: benefits ?? [],
        isActive: true,
        isScraped: false,
        daysRemaining: risk.daysRemaining,
        closingStatus: risk.closingStatus,
      },
      include: {
        company: {
          select: {
            id: true,
            name: true,
            slug: true,
            logoUrl: true,
            industryCategory: true,
          },
        },
      },
    });

    return Response.json(
      {
        success: true,
        data: {
          ...opportunity,
          matchScore: null,
          stipendMin: opportunity.stipendMin?.toNumber() ?? null,
          stipendMax: opportunity.stipendMax?.toNumber() ?? null,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return handleApiError(error);
  }
}
