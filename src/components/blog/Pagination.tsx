import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Pagination({
  currentPage,
  totalPages,
  basePath,
}: {
  currentPage: number;
  totalPages: number;
  basePath: string;
}) {
  if (totalPages <= 1) {
    return null;
  }

  const buildHref = (page: number) => (page === 1 ? basePath : `${basePath}?page=${page}`);

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
      <Link
        aria-disabled={currentPage <= 1}
        className="group inline-flex items-center gap-2 rounded-full border border-black/5 bg-white px-5 py-3 text-sm font-semibold shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md aria-disabled:pointer-events-none aria-disabled:opacity-40"
        href={buildHref(Math.max(1, currentPage - 1))}
      >
        <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        Önceki
      </Link>

      <div className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]">
        <span className="text-[var(--color-primary)]">{currentPage}</span>
        <span className="text-[var(--color-text-muted)]">/</span>
        <span className="text-[var(--color-text-muted)]">{totalPages}</span>
      </div>

      <Link
        aria-disabled={currentPage >= totalPages}
        className="group inline-flex items-center gap-2 rounded-full border border-black/5 bg-white px-5 py-3 text-sm font-semibold shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md aria-disabled:pointer-events-none aria-disabled:opacity-40"
        href={buildHref(Math.min(totalPages, currentPage + 1))}
      >
        Sonraki
        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
