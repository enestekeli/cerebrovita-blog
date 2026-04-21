"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center p-6">
      <div className="mx-auto max-w-md space-y-6 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50">
          <AlertTriangle className="h-7 w-7 text-red-500" />
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[var(--color-primary)]">
            Sayfa yüklenemedi
          </h2>
          <p className="text-sm text-[var(--color-text-muted)]">
            Bu sayfada bir hata oluştu. Tekrar deneyebilir veya admin paneline dönebilirsiniz.
          </p>
          {error.digest && (
            <p className="text-xs text-[var(--color-text-muted)] opacity-60">
              Hata kodu: {error.digest}
            </p>
          )}
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-xl bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            <RefreshCw className="h-4 w-4" />
            Tekrar dene
          </button>
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] px-5 py-2.5 text-sm font-semibold transition hover:bg-[var(--color-bg-soft)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Admin paneli
          </Link>
        </div>
      </div>
    </div>
  );
}
