import { NextRequest } from "next/server";
import { supabase } from "@/lib/supabase/client";
import { getAuthenticatedUserId, handleApiError } from "@/lib/auth/middleware";

export async function POST(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId(request);

    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return Response.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "No file provided" } },
        { status: 400 }
      );
    }

    const allowedTypes = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (!allowedTypes.includes(file.type)) {
      return Response.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "File must be PDF, DOC, or DOCX" } },
        { status: 400 }
      );
    }

    if (file.size > 10 * 1024 * 1024) {
      return Response.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "File size must be under 10MB" } },
        { status: 400 }
      );
    }

    const ext = file.name.split(".").pop() ?? "pdf";
    const fileName = `${userId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    const buffer = Buffer.from(await file.arrayBuffer());

    const { data, error } = await supabase.storage
      .from("resumes")
      .upload(fileName, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (error) {
      console.error("Supabase upload error:", error);
      return Response.json(
        { success: false, error: { code: "UPLOAD_ERROR", message: "Failed to upload file" } },
        { status: 500 }
      );
    }

    const { data: { publicUrl } } = supabase.storage
      .from("resumes")
      .getPublicUrl(fileName);

    return Response.json({
      success: true,
      data: {
        path: data.path,
        url: publicUrl,
        name: file.name,
        size: file.size,
        type: file.type,
      },
    }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
