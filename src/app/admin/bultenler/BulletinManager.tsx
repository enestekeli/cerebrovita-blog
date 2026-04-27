"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createBulletinAction, deleteBulletinAction } from "@/lib/bulletin-actions";

type Bulletin = {
  id: number;
  title: string;
  pdfUrl: string;
  month: number;
  year: number;
  createdAt: Date;
};

export function BulletinManager({ bulletins }: { bulletins: Bulletin[] }) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [pdfUrl, setPdfUrl] = useState("");

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      setError("Sadece PDF dosyası yükleyebilirsiniz.");
      return;
    }

    setUploading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/admin/upload-pdf", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Yükleme hatası");
      }

      setPdfUrl(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Yükleme sırasında bir hata oluştu");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);
    if (!pdfUrl) {
      setError("Lütfen bir PDF yükleyin.");
      return;
    }

    formData.append("pdfUrl", pdfUrl);

    startTransition(async () => {
      const result = await createBulletinAction(formData);
      if (result.ok) {
        setPdfUrl("");
        (e.target as HTMLFormElement).reset();
      } else {
        setError(result.message);
      }
    });
  };

  const handleDelete = (id: number) => {
    if (!confirm("Bu bülteni silmek istediğinizden emin misiniz?")) return;
    
    startTransition(async () => {
      const result = await deleteBulletinAction(id);
      if (!result.ok) {
        alert(result.message);
      }
    });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <form onSubmit={handleSubmit} className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-[var(--color-primary)]">Yeni Bülten Ekle</h2>

          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-[var(--color-text-muted)]">Başlık</label>
              <input
                required
                name="title"
                type="text"
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none"
                placeholder="Örn: Ekim 2026 Nöroloji Özeti"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-muted)]">Ay</label>
                <select
                  required
                  name="month"
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none"
                >
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                    <option key={m} value={m}>{m}. Ay</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-muted)]">Yıl</label>
                <input
                  required
                  name="year"
                  type="number"
                  defaultValue={new Date().getFullYear()}
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-[var(--color-text-muted)]">PDF Dosyası</label>
              <input
                type="file"
                accept=".pdf"
                onChange={handleUpload}
                disabled={uploading || isPending}
                className="w-full text-sm"
              />
              {uploading && <p className="mt-1 text-xs text-blue-600">Yükleniyor...</p>}
              {pdfUrl && <p className="mt-1 text-xs text-emerald-600">Dosya yüklendi!</p>}
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={isPending || uploading || !pdfUrl}
              className="w-full rounded-xl bg-[var(--color-primary)] py-2 text-sm font-semibold text-white transition hover:bg-[var(--color-primary)]/90 disabled:opacity-50"
            >
              {isPending ? "Ekleniyor..." : "Bülten Ekle"}
            </button>
          </div>
        </form>
      </div>

      <div className="lg:col-span-2">
        <div className="rounded-2xl border border-[var(--color-border)] bg-white overflow-hidden shadow-sm">
          {bulletins.length === 0 ? (
            <p className="px-6 py-8 text-sm text-[var(--color-text-muted)]">Henüz bülten eklenmemiş.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] text-left text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                  <th className="px-6 py-3">Başlık</th>
                  <th className="px-6 py-3">Tarih</th>
                  <th className="px-6 py-3">İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {bulletins.map((bulletin) => (
                  <tr key={bulletin.id} className="transition-colors hover:bg-[var(--color-bg-soft)]">
                    <td className="px-6 py-4 font-medium text-[var(--color-primary)]">
                      <a href={bulletin.pdfUrl} target="_blank" rel="noreferrer" className="hover:underline">
                        {bulletin.title}
                      </a>
                    </td>
                    <td className="px-6 py-4 text-[var(--color-text-muted)]">
                      {bulletin.month}/{bulletin.year}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDelete(bulletin.id)}
                        disabled={isPending}
                        className="text-red-600 hover:text-red-800 disabled:opacity-50"
                      >
                        Sil
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
