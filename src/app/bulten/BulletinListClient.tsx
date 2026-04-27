"use client";

import { useState } from "react";
import { FileText, Eye } from "lucide-react";
import { BulletinModal } from "@/components/bulletins/BulletinModal";

type Bulletin = {
  id: number;
  title: string;
  pdfUrl: string;
  month: number;
  year: number;
};

export function BulletinListClient({ bulletins }: { bulletins: Bulletin[] }) {
  const [selectedBulletin, setSelectedBulletin] = useState<Bulletin | null>(null);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {bulletins.map((bulletin) => (
          <div
            key={bulletin.id}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-bg-soft)] text-[var(--color-accent-dark)]">
              <FileText className="h-6 w-6" />
            </div>
            
            <h3 className="mb-2 text-lg font-bold text-[var(--color-primary)]">{bulletin.title}</h3>
            <p className="mb-6 text-sm text-[var(--color-text-muted)]">
              {bulletin.month}/{bulletin.year}
            </p>

            <button
              onClick={() => setSelectedBulletin(bulletin)}
              className="mt-auto flex items-center justify-center gap-2 rounded-xl bg-[var(--color-bg-soft)] py-2.5 text-sm font-semibold text-[var(--color-primary)] transition-colors group-hover:bg-[var(--color-accent)] group-hover:text-white"
            >
              <Eye className="h-4 w-4" />
              PDF&apos;i Görüntüle
            </button>
          </div>
        ))}

        {bulletins.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-bg-soft)] p-12 text-center text-[var(--color-text-muted)]">
            Henüz aylık bülten yayınlanmamış.
          </div>
        )}
      </div>

      {selectedBulletin && (
        <BulletinModal
          pdfUrl={selectedBulletin.pdfUrl}
          title={selectedBulletin.title}
          onClose={() => setSelectedBulletin(null)}
        />
      )}
    </>
  );
}
