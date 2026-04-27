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
    <section className="py-24 bg-[var(--color-bg-soft)]">
      <div className="section-spacing">
        {/* Top Header */}
        <div className="mb-12 flex items-end justify-between border-b border-[var(--color-border)] pb-6 md:mb-16">
          <h2 className="font-display text-sm font-bold tracking-[0.25em] uppercase text-slate-400">
            İçindekiler / Odak Alanları
          </h2>
          {categories.length > 5 && (
            <Link 
              href="/blog" 
              className="text-xs font-bold uppercase tracking-widest text-slate-400 transition-colors hover:text-slate-900"
            >
              Tümünü İncele
            </Link>
          )}
        </div>

        {/* Catalog List */}
        <div className="flex flex-col">
          {visible.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={`/kategori/${category.slug}`}
                className="group flex flex-col justify-between border-b border-[var(--color-border)] py-10 transition-all duration-500 hover:bg-[var(--color-bg)]/30 md:flex-row md:items-center md:py-12 lg:py-14"
              >
                {/* Left Side: Category Title */}
                <div className="mb-4 w-full shrink-0 pr-8 md:mb-0 md:w-1/3 lg:w-2/5">
                  <h3 className="font-display text-3xl font-black tracking-tight text-slate-900 transition-colors duration-500 group-hover:text-[var(--color-accent)] md:text-4xl lg:text-5xl">
                    {category.name}
                  </h3>
                </div>
                
                {/* Right Side: Description and Icon */}
                <div className="flex w-full items-center justify-between pr-4 md:w-2/3 lg:w-3/5">
                  <p className="max-w-xl text-base font-medium leading-relaxed text-slate-500 transition-colors duration-500 group-hover:text-slate-800 md:text-lg">
                    {category.description || `${category.name} alanındaki en güncel araştırmaları, yenilikçi yaklaşımları ve uzman analizlerini keşfedin.`}
                  </p>
                  
                  <div className="ml-6 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-bg)] text-slate-400 transition-all duration-500 group-hover:bg-slate-900 group-hover:text-white md:ml-10">
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
