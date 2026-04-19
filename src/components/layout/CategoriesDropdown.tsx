"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Category = { id: number; name: string; slug: string };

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
        className="inline-flex items-center gap-1.5 leading-none text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-text-muted)] transition hover:text-[var(--color-primary)]"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        Kategoriler
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open ? (
        <div className="absolute left-0 top-full z-50 mt-2 min-w-[240px] rounded-xl border border-[var(--color-border)] bg-white p-2 shadow-[0_8px_32px_rgba(15,23,42,0.12)]">
          {categories.length > 0 ? (
            <div className="grid gap-0.5">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--color-primary)] transition hover:bg-[var(--color-bg-soft)]"
                  href={`/kategori/${category.slug}`}
                  onClick={() => setOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          ) : (
            <p className="px-3 py-2 text-sm text-[var(--color-text-muted)]">
              Kategoriler bağlanınca burada listelenecek.
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
