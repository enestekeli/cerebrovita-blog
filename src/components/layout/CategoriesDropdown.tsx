"use client";

import Link from "next/link";
import { ChevronDown, LayoutGrid } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Category = { id: number; name: string; slug: string; color: string };

export function CategoriesDropdown({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onOutsideClick(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        aria-expanded={open}
        className="group inline-flex items-center gap-1.5 leading-none text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-text-muted)] transition hover:text-[var(--color-primary)]"
        onClick={() => setOpen((v) => !v)}
        type="button"
      >
        Kategoriler
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-full z-50 mt-3 w-64 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] shadow-[0_12px_40px_rgba(15,23,42,0.13)] overflow-hidden"
          >
            {/* Coming Soon Message */}
            <div className="flex flex-col items-center justify-center py-14 px-6 text-center bg-white/50">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-accent)] text-black shadow-lg shadow-[var(--color-accent)]/20 animate-pulse">
                <LayoutGrid className="h-10 w-10" />
              </div>
              <h4 className="text-3xl font-black uppercase tracking-tighter text-[var(--color-primary)]">YAKINDA</h4>
              <p className="mt-3 text-xs font-medium leading-relaxed text-[var(--color-text-muted)] max-w-[180px]">
                Kategorilerimiz üzerinde titizlikle çalışıyoruz.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
