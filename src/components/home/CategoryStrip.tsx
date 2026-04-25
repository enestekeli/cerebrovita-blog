"use client";

import { motion } from "framer-motion";
import { ArrowRight, Hash } from "lucide-react";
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
      <div className="mb-8 flex items-end justify-between md:mb-10">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--color-primary)] md:text-3xl">
            Odak Alanları
          </h2>
          <p className="mt-2 text-sm text-[var(--color-text-muted)] md:text-base">
            Tıbbın farklı disiplinlerindeki içerikleri keşfedin.
          </p>
        </div>
        {hasMore && (
          <Link
            href="/blog"
            className="group hidden items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-primary)] shadow-sm transition-all duration-300 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:shadow-md md:inline-flex"
          >
            Tüm Konular
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {visible.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: index * 0.1, ease }}
          >
            <Link
              href={`/kategori/${category.slug}`}
              className="group relative flex min-h-[160px] flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/30 hover:shadow-md md:min-h-[180px]"
            >
              {/* Subtle hover gradient */}
              <div
                className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `linear-gradient(to bottom right, transparent, ${category.color}0D)`,
                }}
              />
              
              <div
                className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 transition-colors duration-300 group-hover:bg-white"
                style={{ color: category.color }}
              >
                <Hash className="h-4 w-4" />
              </div>

              <div>
                <h3 className="font-display text-lg font-bold tracking-tight text-[var(--color-primary)] transition-colors group-hover:text-[var(--color-accent)]">
                  {category.name}
                </h3>
                <div className="mt-3 flex items-center text-[11px] font-bold uppercase tracking-widest text-[var(--color-text-muted)] opacity-0 transition-all duration-300 group-hover:text-[var(--color-accent)] group-hover:opacity-100">
                  İncele <ArrowRight className="ml-1 h-3 w-3" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {hasMore && (
        <div className="mt-8 text-center md:hidden">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-6 py-3 text-sm font-semibold text-[var(--color-primary)] shadow-sm transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            Tüm Konuları Gör
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </section>
  );
}
