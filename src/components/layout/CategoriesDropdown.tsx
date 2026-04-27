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
            {/* Header */}
            <div className="flex items-center gap-2 border-b border-[var(--color-border)] px-4 py-3">
              <LayoutGrid className="h-3.5 w-3.5 text-[var(--color-text-muted)]" />
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
                Tüm Kategoriler
              </span>
              <span className="ml-auto rounded-full bg-[var(--color-bg-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--color-text-muted)]">
                {categories.length}
              </span>
            </div>

            {/* Scrollable list */}
            {categories.length > 0 ? (
              <div className="max-h-[340px] overflow-y-auto overscroll-contain py-1.5 scrollbar-thin">
                {categories.map((cat, i) => (
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.018, duration: 0.2 }}
                  >
                    <Link
                      href={`/kategori/${cat.slug}`}
                      onClick={() => setOpen(false)}
                      className="group/item flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-[var(--color-bg-soft)]"
                    >
                      {/* Color dot */}
                      <span
                        className="h-2 w-2 shrink-0 rounded-full transition-transform duration-200 group-hover/item:scale-125"
                        style={{ backgroundColor: cat.color, boxShadow: `0 0 0 2px white, 0 0 0 3px ${cat.color}` }}
                      />
                      <span className="flex-1 truncate text-sm font-medium text-[var(--color-primary)] transition-colors group-hover/item:text-[var(--color-accent)]">
                        {cat.name}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="px-4 py-5 text-sm text-[var(--color-text-muted)]">
                Henüz kategori yok.
              </p>
            )}

            {/* Footer CTA */}
            <div className="border-t border-[var(--color-border)] px-4 py-2.5">
              <Link
                href="/blog"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-[var(--color-bg-soft)] px-3 py-2 text-xs font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-accent)] hover:text-white"
              >
                Tüm yazılara göz at →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
