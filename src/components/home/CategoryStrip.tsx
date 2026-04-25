"use client";

import { motion } from "framer-motion";
import { ArrowRight, Hash } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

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

  const getBentoClasses = (index: number) => {
    switch (index) {
      case 0:
        return "md:col-span-2 md:row-span-2 min-h-[300px] md:min-h-[500px]";
      case 1:
      case 2:
      case 3:
      case 4:
        return "md:col-span-1 md:row-span-1 min-h-[200px] md:min-h-[240px]";
      default:
        return "md:col-span-1 min-h-[240px]";
    }
  };

  return (
    <section className="relative py-12 md:py-24">
      <div className="mb-10 flex items-end justify-between md:mb-16">
        <div>
          <h2 className="font-display text-3xl font-black tracking-tight text-[var(--color-primary)] md:text-5xl">
            Odak Alanları
          </h2>
          <p className="mt-4 text-sm text-[var(--color-text-muted)] md:text-base">
            Tıbbın farklı disiplinlerindeki en güncel gelişmeleri keşfedin.
          </p>
        </div>
        {hasMore && (
          <Link
            href="/blog"
            className="group hidden items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-6 py-3 text-sm font-bold text-[var(--color-primary)] shadow-sm transition-all duration-300 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:shadow-[0_8px_20px_rgba(13,148,136,0.15)] md:inline-flex"
          >
            Tüm Konular
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:grid-rows-2 lg:gap-6">
        {visible.map((category, index) => {
          const isLarge = index === 0;

          return (
            <motion.div
              key={category.id}
              className={cn("group relative overflow-hidden rounded-[2rem]", getBentoClasses(index))}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease }}
            >
              <Link href={`/kategori/${category.slug}`} className="absolute inset-0 flex flex-col p-8">
                {/* Background base */}
                <div
                  className="absolute inset-0 -z-20 transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ backgroundColor: `${category.color}08` }}
                />
                
                {/* Floating glow */}
                <div
                  className="absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full opacity-40 mix-blend-multiply blur-[80px] transition-all duration-700 ease-out group-hover:scale-150 group-hover:opacity-70"
                  style={{ backgroundColor: category.color }}
                />

                <div className="flex items-start justify-between">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm transition-transform duration-500 group-hover:scale-110 group-hover:shadow-md"
                    style={{ color: category.color }}
                  >
                    <Hash className="h-5 w-5" />
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-black/5 bg-black/5 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    <ArrowRight className="h-4 w-4 text-[var(--color-primary)] transition-transform duration-300 group-hover:-rotate-45" />
                  </div>
                </div>

                <div className="mt-auto">
                  <h3
                    className={cn(
                      "font-display font-black leading-none tracking-tight text-[var(--color-primary)] transition-colors duration-300 group-hover:text-[var(--color-accent)]",
                      isLarge ? "text-4xl md:text-5xl" : "text-2xl md:text-3xl"
                    )}
                  >
                    {category.name}
                  </h3>
                  {category.description && isLarge && (
                    <p className="mt-4 max-w-sm text-base leading-relaxed text-[var(--color-text-muted)]">
                      {category.description}
                    </p>
                  )}
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {hasMore && (
        <div className="mt-8 text-center md:hidden">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-8 py-4 text-sm font-bold text-[var(--color-primary)] shadow-sm transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            Tüm Konuları Gör
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </section>
  );
}
