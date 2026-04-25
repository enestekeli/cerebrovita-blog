"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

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
  const visible = categories.slice(0, 5);
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);

  if (visible.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="section-spacing mb-8 flex items-end justify-between md:mb-12">
        <div>
          <h2 className="font-display text-3xl font-black tracking-tight text-[var(--color-primary)] md:text-4xl">
            Odak Alanları
          </h2>
          <p className="mt-3 text-sm text-[var(--color-text-muted)] md:text-base">
            İlgilendiğiniz tıbbi disiplini seçerek derinlemesine içerikleri keşfedin.
          </p>
        </div>
        <Link
          href="/blog"
          className="group hidden items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-primary)] shadow-sm transition-all duration-300 hover:border-slate-400 hover:shadow-md md:inline-flex"
        >
          Tüm Kategoriler
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="section-spacing">
        {/* Accordion Container */}
        <div className="flex h-[600px] w-full flex-col gap-3 lg:h-[480px] lg:flex-row lg:gap-4">
          {visible.map((category, index) => {
            const isActive = hoveredIndex === index;

            return (
              <motion.div
                key={category.id}
                onMouseEnter={() => setHoveredIndex(index)}
                onClick={() => setHoveredIndex(index)}
                animate={{
                  flex: isActive ? 4 : 1,
                }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "group relative flex cursor-pointer overflow-hidden rounded-[2rem] border transition-colors duration-500",
                  isActive 
                    ? "border-slate-800 bg-slate-900 shadow-xl" 
                    : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                )}
              >
                {/* Background Pattern for Active State */}
                {isActive && (
                  <div className="pointer-events-none absolute inset-0 opacity-10 mix-blend-overlay">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:2rem_2rem]" />
                  </div>
                )}

                <Link 
                  href={`/kategori/${category.slug}`} 
                  className="relative z-10 flex h-full w-full flex-col justify-between p-6 md:p-8"
                >
                  {/* Top Icon */}
                  <div className="flex items-center justify-between">
                    <div
                      className={cn(
                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors duration-500",
                        isActive ? "bg-white/10 text-white" : "bg-white text-slate-400 shadow-sm"
                      )}
                    >
                      <BookOpen className="h-5 w-5" />
                    </div>

                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition-transform duration-300 hover:scale-110"
                      >
                        <ArrowRight className="h-4 w-4 -rotate-45" />
                      </motion.div>
                    )}
                  </div>

                  {/* Bottom Text Content */}
                  <div className="mt-auto flex flex-col justify-end">
                    {/* Collapsed State Text (Vertical on LG) */}
                    <div
                      className={cn(
                        "absolute bottom-8 left-8 origin-bottom-left whitespace-nowrap transition-all duration-500",
                        isActive ? "pointer-events-none opacity-0" : "opacity-100 lg:-rotate-90 lg:translate-y-8 lg:translate-x-4"
                      )}
                    >
                      <span className="font-display text-xl font-bold tracking-tight text-slate-600 lg:text-2xl">
                        {category.name}
                      </span>
                    </div>

                    {/* Expanded State Text */}
                    <div
                      className={cn(
                        "flex w-[200px] flex-col transition-all duration-500 md:w-[300px] lg:w-[400px]",
                        isActive ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0"
                      )}
                    >
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-2">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-3xl font-black tracking-tight text-white md:text-4xl lg:text-5xl">
                        {category.name}
                      </h3>
                      {category.description && (
                        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-300 md:text-base">
                          {category.description}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:bg-slate-50"
          >
            Tüm Kategorileri Gör
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
