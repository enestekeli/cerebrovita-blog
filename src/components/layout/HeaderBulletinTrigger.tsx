"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";
import { BulletinModal } from "@/components/bulletins/BulletinModal";

type Bulletin = {
  title: string;
  pdfUrl: string;
};

export function HeaderBulletinTrigger({ bulletin }: { bulletin: Bulletin }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="group relative inline-flex items-center gap-1.5 rounded-full border border-[var(--color-accent)]/30 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-dark)] transition hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/5"
      >
        <BookOpen className="h-3.5 w-3.5" />
        Aylık Bülten
      </button>

      {isOpen && (
        <BulletinModal
          pdfUrl={bulletin.pdfUrl}
          title={bulletin.title}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
