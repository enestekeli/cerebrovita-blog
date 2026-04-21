"use server";

import slugify from "slugify";
import { revalidatePath } from "next/cache";
import { PostStatus } from "@prisma/client";
import { requireAdmin } from "@/lib/admin-guard";
import { prismaAdmin } from "@/lib/prisma";
import { postSchema } from "@/lib/validations";
import type { ActionState } from "@/lib/action-state";
import { createAuditLog } from "@/lib/audit";

function toSlug(text: string) {
  return slugify(text, { lower: true, strict: true, locale: "tr" });
}

async function uniqueSlug(base: string, excludeId?: number) {
  let slug = base;
  let counter = 2;
  while (true) {
    const existing = await prismaAdmin.post.findFirst({
      where: {
        slug,
        ...(excludeId ? { NOT: { id: excludeId } } : {}),
      },
    });
    if (!existing) return slug;
    slug = `${base}-${counter++}`;
  }
}

function flattenErrors(error: { flatten: () => { fieldErrors: Record<string, string[]> } }) {
  return error.flatten().fieldErrors;
}

export async function createPostAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const guard = await requireAdmin();
  if (!guard.ok) return { status: "error", message: guard.error };

  const raw = {
    title: formData.get("title"),
    content: formData.get("content"),
    excerpt: formData.get("excerpt"),
    featuredImage: formData.get("featuredImage"),
    categoryId: formData.get("categoryId"),
    status: formData.get("status"),
  };

  const parsed = postSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Form alanlarını kontrol edin.",
      fieldErrors: flattenErrors(parsed.error),
    };
  }

  const slug = await uniqueSlug(toSlug(parsed.data.title));
  const categoryId =
    parsed.data.categoryId && parsed.data.categoryId !== ""
      ? Number(parsed.data.categoryId)
      : null;

  const post = await prismaAdmin.post.create({
    data: {
      title: parsed.data.title,
      slug,
      content: parsed.data.content,
      excerpt: parsed.data.excerpt || null,
      featuredImage: parsed.data.featuredImage || null,
      categoryId,
      authorId: guard.userId,
      status: parsed.data.status as PostStatus,
    },
  });

  await createAuditLog({
    action: "CREATE_POST",
    entity: "Post",
    entityId: post.id,
    meta: `Yazı oluşturuldu: ${post.title}`,
  });

  revalidatePath("/admin/yazilar");
  revalidatePath("/blog");
  revalidatePath("/");

  return { status: "success" as const, redirectTo: "/admin/yazilar" };
}

export async function updatePostAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const guard = await requireAdmin();
  if (!guard.ok) return { status: "error", message: guard.error };

  const id = Number(formData.get("id"));
  if (!id) return { status: "error", message: "Geçersiz yazı ID'si." };

  const raw = {
    title: formData.get("title"),
    content: formData.get("content"),
    excerpt: formData.get("excerpt"),
    featuredImage: formData.get("featuredImage"),
    categoryId: formData.get("categoryId"),
    status: formData.get("status"),
  };

  const parsed = postSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Form alanlarını kontrol edin.",
      fieldErrors: flattenErrors(parsed.error),
    };
  }

  const slug = await uniqueSlug(toSlug(parsed.data.title), id);
  const categoryId =
    parsed.data.categoryId && parsed.data.categoryId !== ""
      ? Number(parsed.data.categoryId)
      : null;

  await prismaAdmin.post.update({
    where: { id },
    data: {
      title: parsed.data.title,
      slug,
      content: parsed.data.content,
      excerpt: parsed.data.excerpt || null,
      featuredImage: parsed.data.featuredImage || null,
      categoryId,
      status: parsed.data.status as PostStatus,
    },
  });

  await createAuditLog({
    action: "UPDATE_POST",
    entity: "Post",
    entityId: id,
    meta: `Yazı güncellendi: ${parsed.data.title}`,
  });

  revalidatePath("/admin/yazilar");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/blog");
  revalidatePath("/");

  return { status: "success" as const, redirectTo: "/admin/yazilar" };
}

export async function deletePostAction(id: number) {
  const guard = await requireAdmin();
  if (!guard.ok) return { ok: false as const, message: guard.error };

  const post = await prismaAdmin.post.findUnique({
    where: { id },
    select: { id: true, title: true, slug: true },
  });
  if (!post) return { ok: false as const, message: "Yazı bulunamadı." };

  await prismaAdmin.post.update({
    where: { id },
    data: { deletedAt: new Date() },
  });

  await createAuditLog({
    action: "ARCHIVE_POST",
    entity: "Post",
    entityId: id,
    meta: `Yazı arşive alındı: ${post.title}`,
  });

  revalidatePath("/admin/yazilar");
  revalidatePath("/blog");
  revalidatePath("/");

  return { ok: true as const };
}

export async function restorePostAction(id: number) {
  const guard = await requireAdmin();
  if (!guard.ok) return { ok: false as const, message: guard.error };

  const post = await prismaAdmin.post.findUnique({
    where: { id },
    select: { id: true, title: true, slug: true },
  });
  if (!post) return { ok: false as const, message: "Yazı bulunamadı." };

  await prismaAdmin.post.update({
    where: { id },
    data: { deletedAt: null },
  });

  await createAuditLog({
    action: "RESTORE_POST",
    entity: "Post",
    entityId: id,
    meta: `Yazı arşivden geri alındı: ${post.title}`,
  });

  revalidatePath("/admin/yazilar");
  revalidatePath("/blog");

  return { ok: true as const };
}

export async function permanentDeletePostAction(id: number) {
  const guard = await requireAdmin();
  if (!guard.ok) return { ok: false as const, message: guard.error };

  const post = await prismaAdmin.post.findUnique({
    where: { id },
    select: { id: true, title: true },
  });
  if (!post) return { ok: false as const, message: "Yazı bulunamadı." };

  await prismaAdmin.post.delete({ where: { id } });

  await createAuditLog({
    action: "DELETE_POST",
    entity: "Post",
    entityId: id,
    meta: `Yazı kalıcı silindi: ${post.title}`,
  });

  revalidatePath("/admin/yazilar");
  revalidatePath("/blog");

  return { ok: true as const };
}

export async function togglePostStatusAction(id: number, currentStatus: PostStatus) {
  const guard = await requireAdmin();
  if (!guard.ok) return { ok: false as const, message: guard.error };

  const nextStatus: PostStatus =
    currentStatus === PostStatus.PUBLISHED ? PostStatus.DRAFT : PostStatus.PUBLISHED;

  const post = await prismaAdmin.post.update({
    where: { id },
    data: { status: nextStatus },
    select: { id: true, title: true },
  });

  await createAuditLog({
    action: nextStatus === PostStatus.PUBLISHED ? "PUBLISH_POST" : "UNPUBLISH_POST",
    entity: "Post",
    entityId: id,
    meta: `Yazı durumu güncellendi: ${post.title} -> ${nextStatus}`,
  });

  revalidatePath("/admin/yazilar");
  revalidatePath("/blog");
  revalidatePath("/");

  return { ok: true as const };
}
