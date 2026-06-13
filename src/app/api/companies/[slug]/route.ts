import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getAuthenticatedUserId, handleApiError, AuthError } from "@/lib/auth/middleware";

const ALLOWED_UPDATE_FIELDS = [
  "name", "description", "website", "logoUrl", "industryCategory",
  "sector", "headquarters", "regions", "sponsorshipPolicy",
] as const;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await getAuthenticatedUserId(request);
    const { slug } = await params;

    const company = await db.company.findUnique({
      where: { slug },
      include: {
        opportunities: {
          where: { isActive: true },
          orderBy: { applicationDeadline: "asc" },
          take: 20,
        },
        _count: { select: { opportunities: true } },
      },
    });

    if (!company) throw new AuthError("Company not found", "NOT_FOUND");

    return Response.json({ success: true, data: company });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await getAuthenticatedUserId(request);
    const { slug } = await params;
    const body = await request.json();

    const existing = await db.company.findUnique({ where: { slug } });
    if (!existing) throw new AuthError("Company not found", "NOT_FOUND");

    const updateData: Record<string, unknown> = {};
    for (const key of Object.keys(body)) {
      if ((ALLOWED_UPDATE_FIELDS as readonly string[]).includes(key)) {
        updateData[key] = body[key];
      }
    }

    if (Object.keys(updateData).length === 0) {
      return Response.json({ success: false, error: { code: "VALIDATION_ERROR", message: "No valid fields provided" } }, { status: 400 });
    }

    const company = await db.company.update({
      where: { slug },
      data: updateData,
    });

    return Response.json({ success: true, data: company });
  } catch (error) {
    return handleApiError(error);
  }
}
