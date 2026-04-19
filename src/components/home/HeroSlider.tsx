"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { HeroSlide } from "@/lib/content";
import { cn } from "@/lib/utils";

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
        className="overflow-hidden rounded-2xl border border-[var(--color-border)] shadow-[0_4px_32px_rgba(15,23,42,0.08)]"
        ref={emblaRef}
      >
        <div className="flex">
          {slides.map((slide) => (
            <div key={slide.id} className="relative min-w-0 flex-[0_0_100%]">
              <div className="relative min-h-[460px] overflow-hidden lg:min-h-[520px]">

                {/* Ken Burns görsel */}
                <Image
                  alt={slide.title}
                  className="animate-ken-burns object-cover"
                  fill
                  priority
                  sizes="100vw"
                  src={slide.image}
                />

                {/* Radial gradient overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left_bottom,rgba(5,10,20,0.85)_0%,rgba(5,10,20,0.48)_52%,rgba(5,10,20,0.12)_100%)]" />

                {/* İçerik — staggered fade-in-up */}
                <div className="relative z-10 flex min-h-[460px] items-end p-8 text-white lg:min-h-[520px] lg:p-14">
                  <div className="max-w-2xl space-y-5">

                    <span
                      className="inline-flex animate-fade-in-up rounded-full border border-[var(--color-accent)]/60 bg-[var(--color-accent)]/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#5eead4]"
                      style={{ animationDelay: "0ms" }}
                    >
                      Cerebrovita Editör Seçimi
                    </span>

                    <h1
                      className="animate-fade-in-up font-display max-w-xl text-4xl font-bold leading-tight md:text-5xl"
                      style={{ animationDelay: "150ms" }}
                    >
                      {slide.title}
                    </h1>

                    <p
                      className="animate-fade-in-up max-w-xl text-base leading-8 text-white/80 md:text-lg"
                      style={{ animationDelay: "300ms" }}
                    >
                      {slide.description}
                    </p>

                    <div
                      className="animate-fade-in-up flex flex-wrap gap-3 pt-2"
                      style={{ animationDelay: "450ms" }}
                    >
                      <Link
                        className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[var(--color-primary)] transition hover:-translate-y-1 hover:bg-[var(--color-accent-dark)] hover:shadow-[0_10px_30px_rgba(13,148,136,0.45)]"
                        href={slide.href}
                      >
                        İçeriği Keşfet
                      </Link>
                      <Link
                        className="rounded-full border border-white/30 px-5 py-3 text-sm font-medium transition hover:bg-white/10"
                        href="/iletisim"
                      >
                        İletişime Geç
                      </Link>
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
                selectedIndex === index
                  ? "w-10 bg-[var(--color-accent)]"
                  : "w-2.5 bg-[var(--color-border)]",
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
