import { NextRequest } from "next/server";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { getAuthenticatedUserId, handleApiError, AuthError } from "@/lib/auth/middleware";
import { generateSlug } from "@/lib/utils";

const VALID_STATUSES = ["INTERESTED", "APPLIED", "RESUME_SCREENING", "ONLINE_ASSESSMENT", "TECHNICAL_INTERVIEW", "HR_INTERVIEW", "FINAL_ROUND", "OFFER", "REJECTED", "WITHDRAWN"] as const;
type ApplicationStatus = (typeof VALID_STATUSES)[number];

const STATUS_TRANSITIONS: Record<string, string[]> = {
  APPLIED: ["appliedAt"],
  OFFER: ["offerReceivedAt"],
  REJECTED: ["rejectedAt"],
  WITHDRAWN: ["withdrawnAt"],
};

export async function GET(request: NextRequest) {
  try {
    await getAuthenticatedUserId(request);
    const { searchParams } = new URL(request.url);
    const sector = searchParams.get("sector");
    const search = searchParams.get("search");

    const where: Prisma.CompanyFindManyArgs["where"] = {};
    if (sector) where.sector = sector;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    const companies = await db.company.findMany({
      where,
      orderBy: { name: "asc" },
      include: { _count: { select: { opportunities: true } } },
    });

    return Response.json({ success: true, data: { companies } });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    await getAuthenticatedUserId(request);
    const body = await request.json();
    const { name, description, website, logoUrl, industryCategory, sector, headquarters, regions, sponsorshipPolicy } = body;

    if (!name || typeof name !== "string") {
      return Response.json({ success: false, error: { code: "VALIDATION_ERROR", message: "Company name is required" } }, { status: 400 });
    }

    const slug = generateSlug(name);

    const existing = await db.company.findUnique({ where: { slug } });
    if (existing) {
      return Response.json({ success: false, error: { code: "DUPLICATE", message: "A company with this name already exists" } }, { status: 409 });
    }

    const company = await db.company.create({
      data: {
        name, slug: generateSlug(name),
        description: description ?? null,
        website: website ?? null,
        logoUrl: logoUrl ?? null,
        industryCategory: industryCategory ?? null,
        sector: sector ?? null,
        headquarters: headquarters ?? null,
        regions: Array.isArray(regions) ? regions : [],
        sponsorshipPolicy: sponsorshipPolicy ?? null,
      },
    });

    return Response.json({ success: true, data: company }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId(request);
    const body: { applicationId?: string; status?: ApplicationStatus; companyId?: string; opportunityId?: string } = await request.json();

    // Case 1: Update application status by applicationId
    if (body.applicationId && body.status) {
      if (!VALID_STATUSES.includes(body.status)) {
        return Response.json({ success: false, error: { code: "VALIDATION_ERROR", message: `Invalid status: ${body.status}` } }, { status: 400 });
      }

      const existing = await db.applicationTracker.findUnique({ where: { id: body.applicationId } });
      if (!existing) throw new AuthError("Application not found", "NOT_FOUND");
      if (existing.userId !== userId) throw new AuthError("Unauthorized", "UNAUTHORIZED");

      const updateData: Record<string, unknown> = { status: body.status };
      const transitionFields = STATUS_TRANSITIONS[body.status];
      if (transitionFields) {
        for (const field of transitionFields) {
          if (!(existing as Record<string, unknown>)[field]) {
            updateData[field] = new Date();
          }
        }
      }
      updateData.updatedAt = new Date();

      const updated = await db.applicationTracker.update({
        where: { id: body.applicationId },
        data: updateData,
        include: { opportunity: { include: { company: true } } },
      });

      return Response.json({ success: true, data: updated });
    }

    // Case 2: Create or move application for a company+opportunity
    if (body.companyId && body.opportunityId && body.status) {
      if (!VALID_STATUSES.includes(body.status)) {
        return Response.json({ success: false, error: { code: "VALIDATION_ERROR", message: `Invalid status: ${body.status}` } }, { status: 400 });
      }

      const existing = await db.applicationTracker.findUnique({
        where: { userId_opportunityId: { userId, opportunityId: body.opportunityId } },
      });

      if (existing) {
        const updateData: Record<string, unknown> = { status: body.status };
        const transitionFields = STATUS_TRANSITIONS[body.status];
        if (transitionFields) {
          for (const field of transitionFields) {
            if (!(existing as Record<string, unknown>)[field]) {
              updateData[field] = new Date();
            }
          }
        }
        updateData.updatedAt = new Date();

        const updated = await db.applicationTracker.update({
          where: { id: existing.id },
          data: updateData,
        });

        return Response.json({ success: true, data: updated });
      } else {
        const timestamps: Record<string, Date> = { interestedAt: new Date() };
        if (body.status === "APPLIED") timestamps.appliedAt = new Date();

        const created = await db.applicationTracker.create({
          data: {
            userId, opportunityId: body.opportunityId, companyId: body.companyId,
            status: body.status, ...timestamps,
          },
        });

        return Response.json({ success: true, data: created }, { status: 201 });
      }
    }

    return Response.json({ success: false, error: { code: "VALIDATION_ERROR", message: "Provide applicationId+status or companyId+opportunityId+status" } }, { status: 400 });
  } catch (error) {
    return handleApiError(error);
  }
}
