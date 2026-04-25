"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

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

  return (
    <section className="py-16 md:py-32">
      <div className="section-spacing mb-8 flex items-end justify-between md:mb-16">
        <div>
          <h2 className="font-display text-xl font-bold uppercase tracking-[0.2em] text-[var(--color-text-muted)] md:text-2xl">
            Odak Alanları
          </h2>
        </div>
      </div>

      <div className="section-spacing">
        <div className="flex flex-col border-t border-[var(--color-border)]">
          {visible.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={`/kategori/${category.slug}`}
                className="group flex w-full items-center justify-between border-b border-[var(--color-border)] py-8 transition-colors duration-500 hover:bg-slate-50/50 md:py-12 lg:py-16"
              >
                <div className="flex items-center gap-6 md:gap-16">
                  {/* Serial Number */}
                  <span className="hidden font-mono text-sm font-medium tabular-nums text-[var(--color-text-muted)] transition-colors duration-300 group-hover:text-[var(--color-primary)] md:block md:text-lg">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  
                  {/* Category Name */}
                  <h3 className="font-display text-4xl font-black uppercase tracking-tight text-[var(--color-primary)] transition-colors duration-500 group-hover:text-[var(--color-accent)] md:text-6xl lg:text-7xl xl:text-[5.5rem]">
                    {category.name}
                  </h3>
                </div>

                {/* Arrow Icon */}
                <div className="flex items-center justify-center text-[var(--color-text-muted)] transition-colors duration-300 group-hover:text-[var(--color-accent)]">
                  <ArrowUpRight className="h-10 w-10 transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:translate-x-2 md:h-16 md:w-16 lg:h-20 lg:w-20" strokeWidth={1.5} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {categories.length > 5 && (
          <div className="mt-12 text-center md:mt-20">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)] md:text-base"
            >
              Tüm Alanları Keşfet
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
