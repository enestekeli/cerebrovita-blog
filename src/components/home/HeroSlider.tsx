"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { HeroSlide } from "@/lib/content";
import { cn } from "@/lib/utils";

const heroMetrics = [
  "Editör seçimi dosyalar",
  "Kanıta dayalı rehberler",
  "Doktorlara özel video arşivi",
];

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    const timer = window.setInterval(() => emblaApi.scrollNext(), 5000);
    return () => {
      emblaApi.off("select", onSelect);
      window.clearInterval(timer);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="section-spacing pt-8">
      <div
        className="overflow-hidden rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-primary)] shadow-[0_20px_70px_rgba(15,23,42,0.14)]"
        ref={emblaRef}
      >
        <div className="flex">
          {slides.map((slide) => (
            <div key={slide.id} className="relative min-w-0 flex-[0_0_100%]">
              <div className="relative min-h-[520px] overflow-hidden lg:min-h-[620px]">
                <Image
                  alt={slide.title}
                  className="animate-ken-burns object-cover"
                  fill
                  priority
                  sizes="100vw"
                  src={slide.image}
                />

                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,10,20,0.92)_0%,rgba(5,10,20,0.74)_42%,rgba(5,10,20,0.18)_100%)]" />
                <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,rgba(13,148,136,0.32),transparent_58%)]" />

                <div className="relative z-10 flex min-h-[520px] items-end p-7 text-white md:p-10 lg:min-h-[620px] lg:p-14">
                  <div className="grid w-full gap-8 lg:grid-cols-[minmax(0,1fr)_290px] lg:items-end">
                    <div className="max-w-3xl space-y-5">
                      <span className="inline-flex rounded-full border border-[var(--color-accent)]/60 bg-[var(--color-accent)]/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#99f6e4]">
                        Cerebrovita Dosya Akışı
                      </span>

                      <h1 className="font-display max-w-2xl text-4xl font-bold leading-tight text-balance md:text-5xl lg:text-6xl">
                        {slide.title}
                      </h1>

                      <p className="max-w-2xl text-base leading-8 text-white/78 md:text-lg">
                        {slide.description}
                      </p>

                      <div className="flex flex-wrap gap-3 pt-2">
                        <Link
                          className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[var(--color-accent-dark)] hover:shadow-[0_10px_30px_rgba(13,148,136,0.45)]"
                          href={slide.href}
                        >
                          Dosyayı aç
                        </Link>
                        <Link
                          className="rounded-full border border-white/25 px-5 py-3 text-sm font-medium transition hover:bg-white/10"
                          href="/blog"
                        >
                          Tüm yazılar
                        </Link>
                      </div>
                    </div>

                    <div className="hidden rounded-[1.75rem] border border-white/12 bg-white/8 p-5 backdrop-blur-md lg:block">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
                        İçerik odağı
                      </p>
                      <div className="mt-5 space-y-4">
                        {heroMetrics.map((metric, index) => (
                          <div
                            key={metric}
                            className="rounded-2xl border border-white/10 bg-black/10 px-4 py-3"
                          >
                            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#99f6e4]">
                              0{index + 1}
                            </p>
                            <p className="mt-2 text-sm leading-7 text-white/80">{metric}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="flex gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              aria-label={`Slide ${index + 1}`}
              className={cn(
                "h-2.5 rounded-full transition-all duration-300",
                selectedIndex === index ? "w-10 bg-[var(--color-accent)]" : "w-2.5 bg-[var(--color-border)]",
              )}
              onClick={() => emblaApi?.scrollTo(index)}
              type="button"
            />
          ))}
        </div>

        <div className="flex gap-2">
          <button
            aria-label="Önceki slide"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-white shadow-sm transition hover:border-[var(--color-accent)] hover:shadow-md"
            onClick={() => emblaApi?.scrollPrev()}
            type="button"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            aria-label="Sonraki slide"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-accent)] text-white shadow-sm transition hover:bg-[var(--color-accent-dark)] hover:shadow-md"
            onClick={() => emblaApi?.scrollNext()}
            type="button"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
