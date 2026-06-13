import { NextRequest } from "next/server";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { getAuthenticatedUserId, handleApiError, AuthError } from "@/lib/auth/middleware";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = await getAuthenticatedUserId(request);
    const { id } = await params;
    const opportunity = await db.opportunity.findUnique({
      where: { id },
      include: { company: true },
    });
    if (!opportunity) throw new AuthError("Opportunity not found", "NOT_FOUND");
    const daysRemaining = opportunity.applicationDeadline
      ? Math.ceil((opportunity.applicationDeadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
      : 365;
    const priorityScore = opportunity.matchScore ?? 50;
    let closingStatus: "urgent" | "upcoming" | "distant" = "distant";
    if (daysRemaining <= 7) closingStatus = "urgent";
    else if (daysRemaining <= 21) closingStatus = "upcoming";
    return Response.json({
      success: true,
      data: { ...opportunity, daysRemaining, priorityScore, closingStatus },
    });
  } catch (error) { return handleApiError(error); }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = await getAuthenticatedUserId(request);
    const { id } = await params;
    const body: Record<string, unknown> = await request.json();
    const allowed = ["title", "description", "closingDate", "url", "location", "visaSponsorship", "stipendMin", "stipendMax", "currency", "durationMonths", "skillsRequired", "domain", "track", "region", "matchScore"];
    const updateData: Record<string, unknown> = {};
    for (const key of Object.keys(body)) {
      if (!allowed.includes(key)) continue;
      if (key === "closingDate" && typeof body[key] === "string") {
        const parsed = new Date(body[key] as string);
        if (isNaN(parsed.getTime())) {
          return Response.json({ success: false, error: { code: "VALIDATION_ERROR", message: "Invalid closingDate format" } }, { status: 400 });
        }
        updateData[key] = parsed;
      } else {
        updateData[key] = body[key];
      }
    }
    if (Object.keys(updateData).length === 0) {
      return Response.json({ success: false, error: { code: "VALIDATION_ERROR", message: "No valid fields provided" } }, { status: 400 });
    }
    const updated = await db.opportunity.update({
      where: { id },
      data: updateData as Prisma.OpportunityUpdateInput,
      include: { company: true },
    });
    return Response.json({ success: true, data: updated });
  } catch (error) { return handleApiError(error); }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = await getAuthenticatedUserId(request);
    const { id } = await params;
    await db.opportunity.delete({ where: { id } });
    return Response.json({ success: true, data: null });
  } catch (error) { return handleApiError(error); }
}
