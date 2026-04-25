"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCallback } from "react";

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
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  if (categories.length === 0) return null;

  return (
    <section className="py-16 md:py-24">
      <div className="section-spacing mb-10 flex items-end justify-between md:mb-16">
        <div>
          <h2 className="font-display text-3xl font-black tracking-tight text-[var(--color-primary)] md:text-5xl">
            Odak Alanları
          </h2>
          <p className="mt-4 text-sm text-[var(--color-text-muted)] md:text-base">
            Tıbbın farklı disiplinlerindeki en güncel içerikleri keşfedin.
          </p>
        </div>
        
        {/* Navigation Buttons for Carousel */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={scrollPrev}
            className="group flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[var(--color-primary)] shadow-sm transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:shadow-md"
            aria-label="Önceki Kategoriler"
          >
            <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-0.5" />
          </button>
          <button
            onClick={scrollNext}
            className="group flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[var(--color-primary)] shadow-sm transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:shadow-md"
            aria-label="Sonraki Kategoriler"
          >
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      <div className="pl-4 md:pl-8 lg:pl-[max(2rem,calc((100vw-72rem)/2))]">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y pr-4 md:pr-8">
            {categories.map((category) => (
              <div key={category.id} className="min-w-0 shrink-0 grow-0 basis-[85%] pl-4 sm:basis-[45%] md:basis-[40%] lg:basis-[30%]">
                <Link
                  href={`/kategori/${category.slug}`}
                  className="group relative flex h-[280px] w-full flex-col justify-end overflow-hidden rounded-[2rem] p-8 transition-all duration-500 hover:-translate-y-2 md:h-[360px]"
                >
                  {/* Base Glass Background */}
                  <div className="absolute inset-0 border border-slate-200/50 bg-slate-50/80 backdrop-blur-3xl transition-colors duration-500 group-hover:bg-white" />
                  
                  {/* Dynamic Color Blur */}
                  <div
                    className="absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-40 mix-blend-multiply blur-[60px] transition-all duration-700 ease-out group-hover:scale-150 group-hover:opacity-60"
                    style={{ backgroundColor: category.color }}
                  />
                  
                  <div
                    className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full opacity-30 mix-blend-multiply blur-[50px] transition-all duration-700 ease-out group-hover:scale-125 group-hover:opacity-50"
                    style={{ backgroundColor: category.color }}
                  />

                  {/* Content */}
                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div className="flex justify-end">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/50 text-[var(--color-primary)] shadow-sm backdrop-blur-sm transition-transform duration-500 group-hover:-rotate-45 group-hover:scale-110 group-hover:bg-white group-hover:shadow-md group-hover:text-[var(--color-accent)]">
                        <ArrowRight className="h-5 w-5" />
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display text-3xl font-black leading-none tracking-tight text-[var(--color-primary)] transition-colors duration-300 group-hover:text-[var(--color-accent)] md:text-4xl">
                        {category.name}
                      </h3>
                      {category.description && (
                        <p className="mt-4 line-clamp-2 text-sm font-medium leading-relaxed text-[var(--color-text-muted)] opacity-80 transition-opacity duration-300 group-hover:opacity-100">
                          {category.description}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
