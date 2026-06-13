import { NextRequest } from "next/server";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { getAuthenticatedUserId, handleApiError, AuthError } from "@/lib/auth/middleware";

// ── Status Pipeline Order ──

const PIPELINE_ORDER = [
  "INTERESTED",
  "APPLIED",
  "RESUME_SCREENING",
  "ONLINE_ASSESSMENT",
  "TECHNICAL_INTERVIEW",
  "HR_INTERVIEW",
  "FINAL_ROUND",
  "OFFER",
  "REJECTED",
  "WITHDRAWN",
] as const;

type ApplicationStatus = (typeof PIPELINE_ORDER)[number];

const VALID_STATUSES: ApplicationStatus[] = [...PIPELINE_ORDER];

// ── Helpers ──

function parseOptionalString(value: string | null): string | undefined {
  return value ?? undefined;
}

function parseOptionalNumber(value: string | null): number | undefined {
  if (value === null || value === undefined) return undefined;
  const n = Number(value);
  return isNaN(n) ? undefined : n;
}

function computeStatusSideEffect(status: ApplicationStatus, currentRecord: { appliedAt: Date | null; offerReceivedAt: Date | null; rejectedAt: Date | null; withdrawnAt: Date | null }) {
  const now = new Date();
  const updates: Record<string, Date | null> = {};

  if (status === "APPLIED" && !currentRecord.appliedAt) {
    updates.appliedAt = now;
  }
  if (status === "OFFER" && !currentRecord.offerReceivedAt) {
    updates.offerReceivedAt = now;
  }
  if (status === "REJECTED" && !currentRecord.rejectedAt) {
    updates.rejectedAt = now;
  }
  if (status === "WITHDRAWN" && !currentRecord.withdrawnAt) {
    updates.withdrawnAt = now;
  }

  return updates;
}

// ── GET Handler ──

export async function GET(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId(request);
    const { searchParams } = new URL(request.url);

    const page = Math.max(1, parseOptionalNumber(searchParams.get("page")) ?? 1);
    const limit = Math.min(100, Math.max(1, parseOptionalNumber(searchParams.get("limit")) ?? 20));
    const skip = (page - 1) * limit;
    const sortBy = searchParams.get("sortBy") ?? "updatedAt";
    const sortOrder = searchParams.get("sortOrder") === "asc" ? "asc" : ("desc" as const);

    // Filters
    const where: Prisma.ApplicationTrackerWhereInput = { userId };

    const statusFilter = parseOptionalString(searchParams.get("status"));
    if (statusFilter) {
      const statuses = statusFilter.split(",").filter((s): s is ApplicationStatus =>
        VALID_STATUSES.includes(s as ApplicationStatus)
      );
      if (statuses.length > 0) {
        where.status = { in: statuses };
      }
    }

    const companyId = parseOptionalString(searchParams.get("companyId"));
    if (companyId) {
      where.companyId = companyId;
    }

    const priorityMin = parseOptionalNumber(searchParams.get("priority"));
    if (priorityMin !== undefined) {
      where.priority = { gte: priorityMin };
    }

    // Build orderBy
    const allowedSortFields = ["appliedAt", "updatedAt", "priority", "status", "createdAt"];
    const sortField = allowedSortFields.includes(sortBy) ? sortBy : "updatedAt";

    const orderBy: Prisma.ApplicationTrackerOrderByWithRelationInput[] = [
      { [sortField]: sortOrder },
      { createdAt: "desc" },
    ];

    // Execute queries
    const [total, applications] = await Promise.all([
      db.applicationTracker.count({ where }),
      db.applicationTracker.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        include: {
          opportunity: {
            select: {
              id: true,
              title: true,
              slug: true,
              track: true,
              matchScore: true,
              applicationDeadline: true,
              closingStatus: true,
              company: {
                select: {
                  id: true,
                  name: true,
                  slug: true,
                  logoUrl: true,
                },
              },
            },
          },
          company: {
            select: {
              id: true,
              name: true,
              slug: true,
              logoUrl: true,
            },
          },
        },
      }),
    ]);

    // Compute status counts
    const statusCounts = await db.applicationTracker.groupBy({
      by: ["status"],
      where: { userId },
      _count: { status: true },
    });

    const statusCountMap: Record<string, number> = {};
    for (const status of VALID_STATUSES) {
      statusCountMap[status] = 0;
    }
    for (const entry of statusCounts) {
      statusCountMap[entry.status] = entry._count.status;
    }

    // Transform decimals to numbers
    const transformed = applications.map((app) => ({
      ...app,
      opportunity: app.opportunity
        ? {
            ...app.opportunity,
            matchScore: app.opportunity.matchScore?.toNumber() ?? null,
            applicationDeadline: app.opportunity.applicationDeadline,
          }
        : null,
    }));

    return Response.json({
      success: true,
      data: { applications: transformed },
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        statusCounts: statusCountMap,
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}

// ── POST Handler ──

export async function POST(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId(request);
    const body = await request.json();

    const { opportunityId, status, priority, notes, resumeVersionId } = body;

    // Validate required fields
    if (!opportunityId) {
      return Response.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Missing required field: opportunityId",
          },
        },
        { status: 400 }
      );
    }

    // Validate opportunity exists
    const opportunity = await db.opportunity.findUnique({
      where: { id: opportunityId },
      select: { id: true, title: true, companyId: true, isActive: true },
    });

    if (!opportunity) {
      return Response.json(
        {
          success: false,
          error: { code: "NOT_FOUND", message: "Opportunity not found" },
        },
        { status: 404 }
      );
    }

    if (!opportunity.isActive) {
      return Response.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Cannot apply to an inactive opportunity",
          },
        },
        { status: 400 }
      );
    }

    // Check for duplicate application
    const existing = await db.applicationTracker.findUnique({
      where: {
        userId_opportunityId: { userId, opportunityId },
      },
    });

    if (existing) {
      return Response.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "You have already applied to this opportunity",
            details: { existingApplicationId: existing.id, currentStatus: existing.status },
          },
        },
        { status: 409 }
      );
    }

    // Validate status
    const targetStatus: ApplicationStatus = status ?? "INTERESTED";
    if (!VALID_STATUSES.includes(targetStatus)) {
      return Response.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: `Invalid status: ${status}. Must be one of: ${VALID_STATUSES.join(", ")}`,
          },
        },
        { status: 400 }
      );
    }

    // Compute side-effect timestamps
    const timestamps = computeStatusSideEffect(targetStatus, {
      appliedAt: null,
      offerReceivedAt: null,
      rejectedAt: null,
      withdrawnAt: null,
    });

    // Create the application
    const application = await db.applicationTracker.create({
      data: {
        userId,
        opportunityId,
        companyId: opportunity.companyId,
        status: targetStatus,
        priority: typeof priority === "number" && priority >= 0 && priority <= 5 ? priority : 0,
        notes: typeof notes === "string" ? notes : null,
        resumeVersionId: typeof resumeVersionId === "string" ? resumeVersionId : null,
        ...timestamps,
        interestedAt: targetStatus === "INTERESTED" ? new Date() : new Date(),
      },
      include: {
        opportunity: {
          select: {
            id: true,
            title: true,
            slug: true,
            track: true,
            matchScore: true,
            applicationDeadline: true,
            company: {
              select: {
                id: true,
                name: true,
                slug: true,
                logoUrl: true,
              },
            },
          },
        },
      },
    });

    return Response.json(
      {
        success: true,
        data: {
          ...application,
          opportunity: application.opportunity
            ? {
                ...application.opportunity,
                matchScore: application.opportunity.matchScore?.toNumber() ?? null,
              }
            : null,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return handleApiError(error);
  }
}
