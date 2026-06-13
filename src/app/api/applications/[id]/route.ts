import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getAuthenticatedUserId, handleApiError, AuthError } from "@/lib/auth/middleware";

const VALID_STATUSES = ["INTERESTED", "APPLIED", "TECHNICAL_INTERVIEW", "OFFER", "REJECTED", "WITHDRAWN"] as const;
type ApplicationStatus = (typeof VALID_STATUSES)[number];

const STATUS_TRANSITIONS: Partial<Record<ApplicationStatus, string[]>> = {
  APPLIED: ["appliedAt"],
  OFFER: ["offerReceivedAt"],
  REJECTED: ["rejectedAt"],
  WITHDRAWN: ["withdrawnAt"],
};

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = await getAuthenticatedUserId(request);
    const { id } = await params;
    const body: { status?: ApplicationStatus; notes?: string } = await request.json();
    const existing = await db.applicationTracker.findUnique({ where: { id } });
    if (!existing) throw new AuthError("Application not found", "NOT_FOUND");
    if (existing.userId !== userId) throw new AuthError("Unauthorized", "UNAUTHORIZED");
    const updateData: Record<string, unknown> = {};
    if (body.notes !== undefined) updateData.notes = body.notes;
    if (body.status) {
      if (!VALID_STATUSES.includes(body.status)) {
        return Response.json({ success: false, error: { code: "VALIDATION_ERROR", message: `Invalid status: ${body.status}. Must be one of: ${VALID_STATUSES.join(", ")}` } }, { status: 400 });
      }
      updateData.status = body.status;
      const transitionFields = STATUS_TRANSITIONS[body.status];
      if (transitionFields) {
        for (const field of transitionFields) {
          if (!(existing as Record<string, unknown>)[field]) {
            updateData[field] = new Date();
          }
        }
      }
    }
    updateData.updatedAt = new Date();
    const updated = await db.applicationTracker.update({
      where: { id },
      data: updateData,
      include: { opportunity: { include: { company: true } } },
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
    const existing = await db.applicationTracker.findUnique({ where: { id } });
    if (!existing) throw new AuthError("Application not found", "NOT_FOUND");
    if (existing.userId !== userId) throw new AuthError("Unauthorized", "UNAUTHORIZED");
    await db.applicationTracker.delete({ where: { id } });
    return Response.json({ success: true, data: null });
  } catch (error) { return handleApiError(error); }
}
