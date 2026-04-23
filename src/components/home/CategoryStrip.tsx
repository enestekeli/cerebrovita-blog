"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1] as const;

export function CategoryStrip({
  categories,
}: {
  categories: {
    id: number;
    name: string;
    slug: string;
    color: string;
    description?: string | null;
  }[];
}) {
  if (categories.length === 0) return null;

  const visible = categories.slice(0, 5);
  const hasMore = categories.length > 5;

  return (
    <section className="section-spacing">
      <div className="overflow-hidden rounded-2xl border border-[var(--color-border)]">
        {visible.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.55, delay: index * 0.08, ease }}
          >
            <Link
              href={`/kategori/${category.slug}`}
              className="group relative flex items-center gap-5 overflow-hidden border-b border-[var(--color-border)] px-7 py-4 last:border-0 md:gap-10 md:px-12 md:py-5"
            >
              {/* Sliding color flood (left → right) */}
              <span
                className="pointer-events-none absolute inset-0 -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
                style={{ backgroundColor: category.color }}
              />

              {/* Number */}
              <span className="relative z-10 w-8 shrink-0 font-display text-sm font-black text-[var(--color-border)] transition-colors duration-300 group-hover:text-white/40 md:w-12 md:text-base">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Category name */}
              <span className="relative z-10 flex-1 font-display text-xl font-black leading-none tracking-tight text-[var(--color-primary)] transition-colors duration-300 group-hover:text-white md:text-3xl lg:text-4xl">
                {category.name}
              </span>

              {/* Description */}
              {category.description && (
                <span className="relative z-10 hidden max-w-[220px] text-sm leading-6 text-[var(--color-text-muted)] transition-colors duration-300 group-hover:text-white/70 xl:block">
                  {category.description}
                </span>
              )}

              {/* Arrow */}
              <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-white shadow-sm transition-all duration-300 group-hover:border-white/25 group-hover:bg-white/20 group-hover:shadow-none">
                <ArrowRight className="h-4 w-4 text-[var(--color-primary)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-white" />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>

      {hasMore && (
        <div className="mt-4 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-6 py-2.5 text-sm font-semibold text-[var(--color-primary)] shadow-sm transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            Tüm konular
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </section>
  );
}
