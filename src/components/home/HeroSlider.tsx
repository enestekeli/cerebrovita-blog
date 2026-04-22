"use client";

import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion } from "framer-motion";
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

  if (slides.length === 0) return null;

  return (
    <section className="section-spacing pt-8">
      <div
        className="overflow-hidden rounded-[2rem] border border-[var(--color-border)] shadow-[0_24px_80px_rgba(15,23,42,0.18)]"
        ref={emblaRef}
      >
        <div className="flex">
          {slides.map((slide, slideIndex) => (
            <div key={slide.id} className="relative min-w-0 flex-[0_0_100%]">
              <div className="relative min-h-[520px] overflow-hidden bg-[var(--color-primary)] lg:min-h-[640px]">
                <Image
                  alt={slide.title}
                  className="animate-ken-burns object-cover"
                  fill
                  priority
                  sizes="100vw"
                  src={slide.image}
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,10,20,0.93)_0%,rgba(5,10,20,0.72)_40%,rgba(5,10,20,0.15)_100%)]" />
                <div
                  aria-hidden
                  className="pointer-events-none absolute right-8 top-1/2 -translate-y-1/2 font-display text-[160px] font-black leading-none text-white/[0.05] select-none lg:text-[200px]"
                >
                  {String(slideIndex + 1).padStart(2, "0")}
                </div>

                {/* Animated text content — re-mounts on each slide change */}
                <div className="relative z-10 flex min-h-[520px] items-end p-7 text-white md:p-10 lg:min-h-[640px] lg:p-14">
                  <AnimatePresence mode="wait">
                    {selectedIndex === slideIndex && (
                      <motion.div
                        key={slide.id}
                        initial={{ opacity: 0, y: 32 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="max-w-3xl space-y-5"
                      >
                        <motion.h1
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                          className="font-display max-w-2xl text-4xl font-black leading-[1.1] tracking-tight md:text-5xl lg:text-6xl"
                        >
                          {slide.title}
                        </motion.h1>

                        <motion.p
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                          className="max-w-xl text-base leading-8 text-white/72 md:text-lg"
                        >
                          {slide.description}
                        </motion.p>

                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="flex flex-wrap gap-3 pt-1"
                        >
                          <Link
                            className="rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-bold text-white shadow-[0_0_24px_rgba(13,148,136,0.4)] transition hover:-translate-y-0.5 hover:bg-[var(--color-accent-dark)] hover:shadow-[0_10px_30px_rgba(13,148,136,0.5)]"
                            href={slide.href}
                          >
                            Yazıyı oku
                          </Link>
                          <Link
                            className="rounded-full border border-white/25 px-6 py-3 text-sm font-medium transition hover:border-white/50 hover:bg-white/10"
                            href="/blog"
                          >
                            Tüm yazılar
                          </Link>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="mt-5 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              aria-label={`Slide ${index + 1}`}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                selectedIndex === index
                  ? "w-8 bg-[var(--color-accent)]"
                  : "w-2 bg-[var(--color-border)] hover:bg-[var(--color-text-muted)]",
              )}
              onClick={() => emblaApi?.scrollTo(index)}
              type="button"
            />
          ))}
          <span className="ml-3 font-display text-xs font-bold tabular-nums text-[var(--color-text-muted)]">
            {String(selectedIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
        </div>

        <div className="flex gap-2">
          <button
            aria-label="Önceki slide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-white shadow-sm transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:shadow-md"
            onClick={() => emblaApi?.scrollPrev()}
            type="button"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            aria-label="Sonraki slide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-accent)] text-white shadow-[0_4px_16px_rgba(13,148,136,0.35)] transition hover:bg-[var(--color-accent-dark)] hover:shadow-[0_6px_20px_rgba(13,148,136,0.5)]"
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
