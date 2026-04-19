"use client";

import { useState } from "react";
import { type PostStatus, type Category } from "@prisma/client";
import { Editor } from "./Editor";
import { useRouter } from "next/navigation";
import { createPostAction, updatePostAction } from "@/lib/admin-posts-actions";
import { ArrowLeft, Save, Globe, FileText } from "lucide-react";
import Link from "next/link";

interface PostFormProps {
  initialData?: {
    id: number;
    title: string;
    content: string;
    excerpt: string | null;
    featuredImage: string | null;
    categoryId: number | null;
    status: PostStatus;
  };
  categories: Category[];
}

export function PostForm({ initialData, categories }: PostFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState(initialData?.content || "");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    formData.set("content", content); // Add the editor content

    try {
      const result = initialData 
        ? await updatePostAction({ status: "idle" }, formData)
        : await createPostAction({ status: "idle" }, formData);

      if (result.status === "error") {
        setError(result.message);
      }
      // Success is handled by redirects in server actions
    } catch (err) {
      setError("Beklenmedik bir hata oluştu.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link 
          href="/admin/yazilar" 
          className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Yazılara Geri Dön
        </Link>
        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl bg-black px-8 py-3 text-sm font-bold text-white transition hover:bg-gray-800 disabled:opacity-50"
        >
          {loading ? "Kaydediliyor..." : initialData ? "Güncelle" : "Yayınla"}
          <Save className="h-4 w-4" />
        </button>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600 border border-red-100 animate-in fade-in slide-in-from-top-2">
          {error}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-[var(--color-text)]">Başlık</label>
            <input
              name="title"
              defaultValue={initialData?.title}
              required
              placeholder="Yazı başlığını girin..."
              className="w-full rounded-2xl border border-[var(--color-border)] bg-white p-4 text-lg font-bold outline-none transition-all focus:border-[var(--color-accent)] focus:ring-4 focus:ring-[var(--color-accent)]/10"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-[var(--color-text)]">İçerik</label>
            <Editor content={content} onChange={setContent} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[32px] border border-[var(--color-border)] bg-white p-8 space-y-6 shadow-sm">
            <h3 className="font-display font-bold flex items-center gap-2">
              <Globe className="h-4 w-4 text-[var(--color-accent-dark)]" />
              Yayın Ayarları
            </h3>
            
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Durum</label>
              <select 
                name="status" 
                defaultValue={initialData?.status || "DRAFT"}
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-3 text-sm outline-none focus:border-[var(--color-accent)] transition-all"
              >
                <option value="DRAFT">Taslak</option>
                <option value="PUBLISHED">Yayında</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Kategori</label>
              <select 
                name="categoryId" 
                defaultValue={initialData?.categoryId || ""}
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-3 text-sm outline-none focus:border-[var(--color-accent)] transition-all"
              >
                <option value="">Kategori Seçin</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="rounded-[32px] border border-[var(--color-border)] bg-white p-8 space-y-6 shadow-sm">
            <h3 className="font-display font-bold flex items-center gap-2">
              <FileText className="h-4 w-4 text-[var(--color-accent-dark)]" />
              Görsel ve Özet
            </h3>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Kapak Görseli URL</label>
              <input
                name="featuredImage"
                type="url"
                defaultValue={initialData?.featuredImage || ""}
                placeholder="https://..."
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-3 text-sm outline-none focus:border-[var(--color-accent)] transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Kısa Özet (Excerpt)</label>
              <textarea
                name="excerpt"
                rows={4}
                defaultValue={initialData?.excerpt || ""}
                placeholder="Yazı hakkında kısa bir özet..."
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-3 text-sm outline-none focus:border-[var(--color-accent)] transition-all resize-none"
              />
            </div>
          </div>
        </div>
      </div>

      {initialData && <input type="hidden" name="id" value={initialData.id} />}
    </form>
  );
}
