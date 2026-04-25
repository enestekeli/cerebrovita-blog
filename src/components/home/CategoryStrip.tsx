"use client";

import { motion } from "framer-motion";
import { Hash } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";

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
  // Duplicate categories to ensure the marquee fills wide screens
  const marqueeItems = useMemo(() => {
    return [...categories, ...categories, ...categories, ...categories].slice(0, 20);
  }, [categories]);

  if (categories.length === 0) return null;

  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(calc(-100% - 1.5rem)); }
          }
          .animate-marquee {
            animation: marquee 30s linear infinite;
          }
          .marquee-container:hover .animate-marquee {
            animation-play-state: paused;
          }
        `
      }} />

      <div className="section-spacing mb-10 flex items-end justify-between md:mb-16">
        <div>
          <h2 className="font-display text-3xl font-black tracking-tight text-[var(--color-primary)] md:text-5xl">
            Odak Alanları
          </h2>
          <p className="mt-4 text-sm text-[var(--color-text-muted)] md:text-base">
            Tıbbın farklı disiplinlerindeki en güncel içerikleri keşfedin.
          </p>
        </div>
      </div>

      <div className="marquee-container relative flex w-full overflow-hidden whitespace-nowrap">
        {/* First Marquee Track */}
        <div className="flex shrink-0 animate-marquee items-center gap-6 px-3">
          {marqueeItems.map((category, index) => (
            <Link
              key={`track1-${category.id}-${index}`}
              href={`/kategori/${category.slug}`}
              className="group relative flex shrink-0 items-center gap-4 rounded-full border border-[var(--color-border)] bg-white px-8 py-5 shadow-sm transition-all duration-500 hover:scale-105 hover:border-transparent hover:shadow-[0_15px_40px_rgba(15,23,42,0.1)]"
            >
              {/* Glow overlay */}
              <div
                className="absolute inset-0 -z-10 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-20"
                style={{ background: `linear-gradient(90deg, transparent, ${category.color}, transparent)` }}
              />

              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-50 transition-colors duration-500 group-hover:bg-white"
                style={{ color: category.color }}
              >
                <Hash className="h-5 w-5" />
              </div>

              <span className="font-display text-xl font-bold tracking-tight text-[var(--color-primary)] transition-colors group-hover:text-[var(--color-accent)]">
                {category.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Second Marquee Track (Seamless Loop) */}
        <div className="flex shrink-0 animate-marquee items-center gap-6 px-3" aria-hidden="true">
          {marqueeItems.map((category, index) => (
            <Link
              key={`track2-${category.id}-${index}`}
              href={`/kategori/${category.slug}`}
              className="group relative flex shrink-0 items-center gap-4 rounded-full border border-[var(--color-border)] bg-white px-8 py-5 shadow-sm transition-all duration-500 hover:scale-105 hover:border-transparent hover:shadow-[0_15px_40px_rgba(15,23,42,0.1)]"
            >
              {/* Glow overlay */}
              <div
                className="absolute inset-0 -z-10 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-20"
                style={{ background: `linear-gradient(90deg, transparent, ${category.color}, transparent)` }}
              />

              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-50 transition-colors duration-500 group-hover:bg-white"
                style={{ color: category.color }}
              >
                <Hash className="h-5 w-5" />
              </div>

              <span className="font-display text-xl font-bold tracking-tight text-[var(--color-primary)] transition-colors group-hover:text-[var(--color-accent)]">
                {category.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Fading Edges */}
        <div className="pointer-events-none absolute bottom-0 left-0 top-0 w-16 bg-gradient-to-r from-slate-50 to-transparent md:w-32 lg:w-48" />
        <div className="pointer-events-none absolute bottom-0 right-0 top-0 w-16 bg-gradient-to-l from-slate-50 to-transparent md:w-32 lg:w-48" />
      </div>
    </section>
  );
}
