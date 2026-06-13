import { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { db } from "@/lib/db";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export function getTokenFromRequest(request: NextRequest): string | null {
  const authHeader = request.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }
  return null;
}

export async function getAuthenticatedUserId(
  request: NextRequest
): Promise<string> {
  const token = getTokenFromRequest(request);

  if (!token) {
    throw new AuthError("Missing or invalid authentication token", "UNAUTHORIZED");
  }

  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) {
    throw new AuthError("Session expired or invalid", "UNAUTHORIZED");
  }

  return user.id;
}

export async function getAuthenticatedUser(request: NextRequest) {
  const userId = await getAuthenticatedUserId(request);
  const user = await db.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      name: true,
      avatarUrl: true,
      subscriptionTier: true,
      onboardingCompleted: true,
    },
  });

  if (!user) {
    throw new AuthError("User not found", "NOT_FOUND");
  }

  return user;
}

export class AuthError extends Error {
  constructor(
    message: string,
    public code: "UNAUTHORIZED" | "FORBIDDEN" | "NOT_FOUND" = "UNAUTHORIZED"
  ) {
    super(message);
    this.name = "AuthError";
  }
}

export function handleApiError(error: unknown) {
  if (error instanceof AuthError) {
    const status =
      error.code === "UNAUTHORIZED"
        ? 401
        : error.code === "FORBIDDEN"
        ? 403
        : 404;
    return Response.json(
      {
        success: false,
        error: { code: error.code, message: error.message },
      },
      { status }
    );
  }

  if (error instanceof SyntaxError) {
    return Response.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Invalid request body format",
        },
      },
      { status: 400 }
    );
  }

  console.error("Unhandled API error:", error);
  return Response.json(
    {
      success: false,
      error: {
        code: "INTERNAL_ERROR",
        message: "An unexpected error occurred",
      },
    },
    { status: 500 }
  );
}
