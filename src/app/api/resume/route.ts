import { NextRequest } from "next/server";
import { supabase } from "@/lib/supabase/client";
import { getAuthenticatedUserId, handleApiError } from "@/lib/auth/middleware";

export async function GET(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId(request);

    const { data, error } = await supabase.storage
      .from("resumes")
      .list(userId, { sortBy: { column: "created_at", order: "desc" } });

    if (error) {
      console.error("Supabase list error:", error);
      return Response.json(
        { success: false, error: { code: "LIST_ERROR", message: "Failed to list resumes" } },
        { status: 500 }
      );
    }

    const files = (data ?? []).map((file) => {
      const { data: { publicUrl } } = supabase.storage
        .from("resumes")
        .getPublicUrl(`${userId}/${file.name}`);

      return {
        name: file.name,
        url: publicUrl,
        size: file.metadata?.size ?? 0,
        createdAt: file.created_at,
        updatedAt: file.updated_at,
      };
    });

    return Response.json({ success: true, data: { resumes: files } });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId(request);

    const { searchParams } = new URL(request.url);
    const fileName = searchParams.get("name");

    if (!fileName) {
      return Response.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "File name is required" } },
        { status: 400 }
      );
    }

    const { error } = await supabase.storage
      .from("resumes")
      .remove([`${userId}/${fileName}`]);

    if (error) {
      console.error("Supabase delete error:", error);
      return Response.json(
        { success: false, error: { code: "DELETE_ERROR", message: "Failed to delete resume" } },
        { status: 500 }
      );
    }

    return Response.json({ success: true, data: null });
  } catch (error) {
    return handleApiError(error);
  }
}
