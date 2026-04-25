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
          className="group hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition-all duration-300 hover:border-slate-300 hover:text-slate-900 hover:shadow-md md:inline-flex"
        >
          Tüm Kategoriler
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="section-spacing">
        {/* Accordion Container */}
        <div className="flex h-[550px] w-full flex-col gap-3 lg:h-[480px] lg:flex-row lg:gap-4">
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
                    ? "border-slate-300 bg-slate-100 shadow-md" 
                    : "border-slate-100 bg-slate-50 hover:bg-slate-100/60"
                )}
              >
                {/* Subtle Background Pattern for Active State */}
                {isActive && (
                  <div className="pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply">
                    <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
                  </div>
                )}

                <Link 
                  href={`/kategori/${category.slug}`} 
                  className="relative z-10 flex h-full w-full flex-col items-center p-6 md:p-8"
                >
                  {/* Top Icon Area */}
                  <div className="flex w-full items-center justify-between">
                    <div
                      className={cn(
                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors duration-500",
                        isActive ? "bg-white text-slate-800 shadow-sm" : "bg-white text-slate-400 shadow-sm"
                      )}
                    >
                      <BookOpen className="h-5 w-5" />
                    </div>

                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-slate-800 shadow-md transition-transform duration-300 hover:scale-110"
                      >
                        <ArrowRight className="h-4 w-4 -rotate-45" />
                      </motion.div>
                    )}
                  </div>

                  {/* Centered Text Content */}
                  <div className="flex flex-1 w-full items-center justify-center relative">
                    
                    {/* Collapsed State Text (Vertical on LG) */}
                    <div
                      className={cn(
                        "absolute flex items-center justify-center transition-all duration-500",
                        isActive ? "pointer-events-none opacity-0 scale-95" : "opacity-100 scale-100 lg:-rotate-90"
                      )}
                    >
                      <span className="font-display text-xl font-bold tracking-tight text-slate-400 lg:text-2xl whitespace-nowrap">
                        {category.name}
                      </span>
                    </div>

                    {/* Expanded State Text */}
                    <div
                      className={cn(
                        "flex w-full flex-col items-center text-center transition-all duration-500",
                        isActive ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
                      )}
                    >
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-3xl font-black tracking-tight text-slate-800 md:text-4xl lg:text-5xl">
                        {category.name}
                      </h3>
                      {category.description && (
                        <p className="mt-4 line-clamp-2 max-w-[80%] text-sm leading-relaxed text-slate-500 md:text-base">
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
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 shadow-sm transition-all hover:bg-slate-50 hover:text-slate-900"
          >
            Tüm Kategorileri Gör
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
