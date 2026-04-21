"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";

export default function GlobalError({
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
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="mx-auto max-w-md space-y-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
          <AlertTriangle className="h-8 w-8 text-red-500" />
        </div>
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-bold text-[var(--color-primary)]">
            Bir şeyler ters gitti
          </h1>
          <p className="text-[var(--color-text-muted)]">
            Beklenmedik bir hata oluştu. Sayfayı yenilemeyi deneyin.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            <RefreshCw className="h-4 w-4" />
            Tekrar dene
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-5 py-2.5 text-sm font-semibold transition hover:bg-[var(--color-bg-soft)]"
          >
            <Home className="h-4 w-4" />
            Anasayfa
          </Link>
        </div>
      </div>
    </div>
  );
}
