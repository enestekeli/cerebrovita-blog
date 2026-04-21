"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin-guard";
import { prismaAdmin } from "@/lib/prisma";
import { adminVideoSchema } from "@/lib/validations";
import { parseYouTubeId, getYouTubeThumbnail } from "@/lib/youtube";
import type { ActionState } from "@/lib/action-state";
import { createAuditLog } from "@/lib/audit";

function flattenErrors(error: { flatten: () => { fieldErrors: Record<string, string[]> } }) {
  return error.flatten().fieldErrors;
}

function parseVideoFormData(formData: FormData) {
  return {
    title: formData.get("title"),
    youtubeUrl: formData.get("youtubeUrl"),
    description: formData.get("description"),
    speaker: formData.get("speaker"),
    category: formData.get("category"),
    broadcastDate: formData.get("broadcastDate"),
    isActive: formData.get("isActive") === "true",
  };
}

export async function createVideoAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const guard = await requireAdmin();
  if (!guard.ok) return { status: "error", message: guard.error };

  const parsed = adminVideoSchema.safeParse(parseVideoFormData(formData));
  if (!parsed.success) {
    return {
      status: "error",
      message: "Form alanlarını kontrol edin.",
      fieldErrors: flattenErrors(parsed.error),
    };
  }

  const youtubeId = parseYouTubeId(parsed.data.youtubeUrl)!;
  const thumbnail = getYouTubeThumbnail(youtubeId);
  const broadcastDate =
    parsed.data.broadcastDate && parsed.data.broadcastDate !== ""
      ? new Date(parsed.data.broadcastDate)
      : null;

  const video = await prismaAdmin.video.create({
    data: {
      title: parsed.data.title,
      youtubeUrl: parsed.data.youtubeUrl,
      youtubeId,
      thumbnail,
      description: parsed.data.description || null,
      speaker: parsed.data.speaker || null,
      category: parsed.data.category || null,
      broadcastDate,
      isActive: parsed.data.isActive ?? true,
    },
  });

  await createAuditLog({
    action: "CREATE_VIDEO",
    entity: "Video",
    entityId: video.id,
    meta: `Video oluşturuldu: ${video.title}`,
  });

  revalidatePath("/admin/videolar");
  revalidatePath("/videolar");

  return { status: "success", message: "Video eklendi." };
}

export async function updateVideoAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const guard = await requireAdmin();
  if (!guard.ok) return { status: "error", message: guard.error };

  const id = Number(formData.get("id"));
  if (!id) return { status: "error", message: "Geçersiz video ID'si." };

  const parsed = adminVideoSchema.safeParse(parseVideoFormData(formData));
  if (!parsed.success) {
    return {
      status: "error",
      message: "Form alanlarını kontrol edin.",
      fieldErrors: flattenErrors(parsed.error),
    };
  }

  const youtubeId = parseYouTubeId(parsed.data.youtubeUrl)!;
  const thumbnail = getYouTubeThumbnail(youtubeId);
  const broadcastDate =
    parsed.data.broadcastDate && parsed.data.broadcastDate !== ""
      ? new Date(parsed.data.broadcastDate)
      : null;

  const video = await prismaAdmin.video.update({
    where: { id },
    data: {
      title: parsed.data.title,
      youtubeUrl: parsed.data.youtubeUrl,
      youtubeId,
      thumbnail,
      description: parsed.data.description || null,
      speaker: parsed.data.speaker || null,
      category: parsed.data.category || null,
      broadcastDate,
      isActive: parsed.data.isActive ?? true,
    },
  });

  await createAuditLog({
    action: "UPDATE_VIDEO",
    entity: "Video",
    entityId: id,
    meta: `Video güncellendi: ${video.title}`,
  });

  revalidatePath("/admin/videolar");
  revalidatePath("/videolar");

  return { status: "success", message: "Video güncellendi." };
}

export async function deleteVideoAction(id: number) {
  const guard = await requireAdmin();
  if (!guard.ok) return { ok: false as const, message: guard.error };

  const video = await prismaAdmin.video.findUnique({
    where: { id },
    select: { id: true, title: true },
  });
  if (!video) return { ok: false as const, message: "Video bulunamadı." };

  await prismaAdmin.video.delete({ where: { id } });

  await createAuditLog({
    action: "DELETE_VIDEO",
    entity: "Video",
    entityId: id,
    meta: `Video silindi: ${video.title}`,
  });

  revalidatePath("/admin/videolar");
  revalidatePath("/videolar");

  return { ok: true as const };
}

export async function toggleVideoActiveAction(id: number, isActive: boolean) {
  const guard = await requireAdmin();
  if (!guard.ok) return { ok: false as const, message: guard.error };

  const video = await prismaAdmin.video.update({
    where: { id },
    data: { isActive: !isActive },
    select: { id: true, title: true, isActive: true },
  });

  await createAuditLog({
    action: video.isActive ? "ACTIVATE_VIDEO" : "DEACTIVATE_VIDEO",
    entity: "Video",
    entityId: id,
    meta: `Video görünürlüğü güncellendi: ${video.title}`,
  });

  revalidatePath("/admin/videolar");
  revalidatePath("/videolar");

  return { ok: true as const };
}
