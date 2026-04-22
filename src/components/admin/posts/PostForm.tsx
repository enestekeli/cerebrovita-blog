"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { type PostStatus, type Category } from "@prisma/client";
import { createPostAction, updatePostAction } from "@/lib/admin-posts-actions";
import { quickCreateCategoryAction } from "@/lib/admin-categories-actions";
import { ArrowLeft, Save, Globe, FileText, Upload, X, ImageIcon, Plus, Check } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { isInternalImageProxy } from "@/lib/utils";

const Editor = dynamic(
  () => import("./Editor").then((m) => ({ default: m.Editor })),
  {
    ssr: false,
    loading: () => (
      <div className="h-[300px] animate-pulse rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)]" />
    ),
  },
);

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
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [imageUrl, setImageUrl] = useState<string>(initialData?.featuredImage || "");
  const [imageUploading, setImageUploading] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Kategori yönetimi
  const [categoryList, setCategoryList] = useState<Category[]>(categories);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    initialData?.categoryId ? String(initialData.categoryId) : "",
  );
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const [newCatColor, setNewCatColor] = useState("#8FCAF1");
  const [newCatLoading, setNewCatLoading] = useState(false);
  const [newCatError, setNewCatError] = useState<string | null>(null);

  async function handleCreateCategory() {
    if (!newCatName.trim()) return;
    setNewCatLoading(true);
    setNewCatError(null);
    try {
      const result = await quickCreateCategoryAction(newCatName.trim(), newCatColor);
      if (!result.ok) {
        setNewCatError(result.error);
      } else {
        setCategoryList((prev) => [...prev, result.category as Category]);
        setSelectedCategoryId(String(result.category.id));
        setNewCatName("");
        setNewCatColor("#8FCAF1");
        setShowNewCategory(false);
      }
    } catch {
      setNewCatError("Beklenmedik bir hata oluştu.");
    } finally {
      setNewCatLoading(false);
    }
  }

  async function handleImageSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageUploading(true);
    setImageError(null);

    const fd = new FormData();
    fd.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const text = await res.text();
      let data: { url?: string; error?: string };
      try {
        data = JSON.parse(text);
      } catch {
        setImageError(`Sunucu hatası (${res.status}): ${text.slice(0, 200)}`);
        return;
      }
      if (!res.ok) {
        setImageError(data.error ?? `Hata ${res.status}`);
      } else if (data.url) {
        setImageUrl(data.url);
      } else {
        setImageError("URL alınamadı.");
      }
    } catch (err) {
      setImageError(`Bağlantı hatası: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setImageUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    formData.set("content", content);
    formData.set("featuredImage", imageUrl);

    try {
      const result = initialData
        ? await updatePostAction({ status: "idle" }, formData)
        : await createPostAction({ status: "idle" }, formData);

      if (result.status === "success" && result.redirectTo) {
        router.push(result.redirectTo);
        return;
      }

      if (result.status === "error") {
        setError(result.message ?? "Bir hata oluştu.");
        if (result.fieldErrors) setFieldErrors(result.fieldErrors as Record<string, string[]>);
      }
    } catch {
      setError("Beklenmedik bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  }

  function fieldError(name: string) {
    const msgs = fieldErrors[name];
    if (!msgs?.length) return null;
    return <p className="mt-1 text-xs text-red-500">{msgs[0]}</p>;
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
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600 border border-red-100">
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
            {fieldError("title")}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-[var(--color-text)]">İçerik</label>
            <Editor content={content} onChange={setContent} />
            {fieldError("content")}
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
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Kategori</label>
                <button
                  type="button"
                  onClick={() => setShowNewCategory((v) => !v)}
                  className="flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-darker)] hover:underline"
                >
                  <Plus className="h-3 w-3" />
                  Yeni
                </button>
              </div>

              {/* Yeni Kategori Inline Formu */}
              {showNewCategory && (
                <div className="space-y-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-3">
                  <input
                    type="text"
                    placeholder="Kategori adı..."
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleCreateCategory())}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--color-accent)]"
                  />
                  <div className="flex items-center gap-2">
                    <label className="text-xs text-[var(--color-text-muted)]">Renk:</label>
                    <input
                      type="color"
                      value={newCatColor}
                      onChange={(e) => setNewCatColor(e.target.value)}
                      className="h-7 w-10 cursor-pointer rounded border border-[var(--color-border)] bg-white p-0.5"
                    />
                    <span className="text-xs text-[var(--color-text-muted)]">{newCatColor}</span>
                  </div>
                  {newCatError && <p className="text-xs text-red-500">{newCatError}</p>}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleCreateCategory}
                      disabled={newCatLoading || !newCatName.trim()}
                      className="flex items-center gap-1 rounded-lg bg-black px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50"
                    >
                      <Check className="h-3 w-3" />
                      {newCatLoading ? "Oluşturuluyor..." : "Oluştur"}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setShowNewCategory(false); setNewCatError(null); }}
                      className="flex items-center gap-1 rounded-lg border border-[var(--color-border)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-muted)]"
                    >
                      <X className="h-3 w-3" />
                      İptal
                    </button>
                  </div>
                </div>
              )}

              <select
                name="categoryId"
                value={selectedCategoryId}
                onChange={(e) => setSelectedCategoryId(e.target.value)}
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-3 text-sm outline-none focus:border-[var(--color-accent)] transition-all"
              >
                <option value="">Kategori Seçin</option>
                {categoryList.map((c) => (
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

            {/* Kapak Görseli Yükleme */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                Kapak Görseli
              </label>

              {/* Önizleme */}
              {imageUrl ? (
                <div className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)]">
                  <div className="relative aspect-video">
                    <Image
                      src={imageUrl}
                      alt="Kapak görseli"
                      fill
                      className="object-cover"
                      sizes="400px"
                      unoptimized={isInternalImageProxy(imageUrl)}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setImageUrl("")}
                    className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={imageUploading}
                  className="flex w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[var(--color-border)] bg-[var(--color-bg-soft)] p-8 text-center transition hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/5 disabled:opacity-50"
                >
                  {imageUploading ? (
                    <>
                      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-border)] border-t-[var(--color-accent)]" />
                      <span className="text-sm text-[var(--color-text-muted)]">Yükleniyor...</span>
                    </>
                  ) : (
                    <>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent)]/10">
                        <ImageIcon className="h-6 w-6 text-[var(--color-accent-dark)]" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[var(--color-text)]">
                          Görsel yükle
                        </p>
                        <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                          PNG, JPG, WebP — maks. 5 MB
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-black px-4 py-2 text-xs font-semibold text-white">
                        <Upload className="h-3.5 w-3.5" />
                        Görsel Seç
                      </span>
                    </>
                  )}
                </button>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageSelect}
                className="hidden"
              />

              {imageError && (
                <p className="text-xs text-red-500">{imageError}</p>
              )}

              {/* Yüklenen URL'yi form'a taşı */}
              <input type="hidden" name="featuredImage" value={imageUrl} />
            </div>

            {/* Özet */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Kısa Özet (Excerpt)</label>
              <textarea
                name="excerpt"
                rows={4}
                defaultValue={initialData?.excerpt || ""}
                placeholder="Yazı hakkında kısa bir özet..."
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-3 text-sm outline-none focus:border-[var(--color-accent)] transition-all resize-none"
              />
              {fieldError("excerpt")}
            </div>
          </div>
        </div>
      </div>

      {initialData && <input type="hidden" name="id" value={initialData.id} />}
    </form>
  );
}
