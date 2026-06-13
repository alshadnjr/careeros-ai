import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getAuthenticatedUserId, handleApiError } from "@/lib/auth/middleware";

export async function GET(_request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId(_request);

    const [connections, totalCount, user] = await Promise.all([
      db.networkConnection.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 20 }),
      db.networkConnection.count({ where: { userId } }),
      db.user.findUnique({
        where: { id: userId },
        select: { targetCompanyIds: true, targetDomains: true },
      }),
    ]);

    const suggested = user?.targetCompanyIds?.length
      ? await db.networkConnection.findMany({
          where: { companyId: { in: user.targetCompanyIds }, userId: { not: userId } },
          take: 6,
          orderBy: { lastContactedAt: "desc" },
        })
      : [];

    const companyIds = [...new Set([...connections.map((c) => c.companyId), ...suggested.map((c) => c.companyId)].filter(Boolean))] as string[];
    const companies = companyIds.length
      ? await db.company.findMany({ where: { id: { in: companyIds } }, select: { id: true, name: true, slug: true } })
      : [];
    const companyMap = new Map(companies.map((c) => [c.id, c]));

    const serialize = (c: typeof connections[0]) => ({
      id: c.id,
      name: c.name,
      title: c.title,
      email: c.email,
      linkedinUrl: c.linkedinUrl,
      company: c.companyId ? companyMap.get(c.companyId) ?? null : null,
      connectionType: c.connectionType,
      referralStatus: c.referralStatus,
      isStarred: c.isStarred,
      lastContactedAt: c.lastContactedAt,
    });

    return Response.json({
      success: true,
      data: {
        connections: connections.map(serialize),
        suggested: suggested.map(serialize),
        totalCount,
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
