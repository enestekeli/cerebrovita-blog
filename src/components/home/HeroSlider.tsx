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
    const timer = window.setInterval(() => emblaApi.scrollNext(), 6000);
    return () => {
      emblaApi.off("select", onSelect);
      window.clearInterval(timer);
    };
  }, [emblaApi, onSelect]);

  if (slides.length === 0) return null;

  return (
    <section className="relative pt-4 pb-12 md:pt-8 md:pb-20">
      <div
        className="overflow-hidden rounded-[2.5rem] bg-[var(--color-primary)] shadow-[0_40px_100px_rgba(15,23,42,0.25)] ring-1 ring-white/10 lg:rounded-[3.5rem]"
        ref={emblaRef}
      >
        <div className="flex">
          {slides.map((slide, slideIndex) => (
            <div key={slide.id} className="relative min-w-0 flex-[0_0_100%]">
              <div className="relative min-h-[580px] overflow-hidden lg:min-h-[760px] 2xl:min-h-[820px]">
                <Image
                  alt={slide.title}
                  className="animate-ken-burns object-cover"
                  fill
                  priority
                  sizes="100vw"
                  src={slide.image}
                />
                {/* Deeper, more refined gradient for text readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-[rgba(5,10,20,0.95)] via-[rgba(5,10,20,0.6)] to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(5,10,20,0.8)] via-transparent to-transparent" />

                <div
                  aria-hidden
                  className="pointer-events-none absolute right-8 top-1/2 -translate-y-1/2 font-display text-[180px] font-black leading-none text-white/[0.04] select-none lg:text-[280px]"
                >
                  {String(slideIndex + 1).padStart(2, "0")}
                </div>

                {/* Animated text content */}
                <div className="relative z-10 flex h-full min-h-[580px] flex-col justify-end p-8 text-white md:p-12 lg:min-h-[760px] lg:p-20 2xl:min-h-[820px]">
                  <AnimatePresence mode="wait">
                    {selectedIndex === slideIndex && (
                      <motion.div
                        key={slide.id}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="max-w-4xl space-y-6"
                      >
                        <motion.h1
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                          className="font-display text-4xl font-black leading-[1.05] tracking-tight text-white md:text-6xl lg:text-[5.5rem]"
                        >
                          {slide.title}
                        </motion.h1>

                        <motion.p
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="max-w-2xl text-base leading-relaxed text-white/80 md:text-xl lg:text-2xl"
                        >
                          {slide.description}
                        </motion.p>

                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="flex flex-wrap items-center gap-4 pt-4"
                        >
                          <Link
                            className="group flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-8 py-4 text-base font-bold text-white shadow-[0_0_40px_rgba(13,148,136,0.4)] transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-accent-dark)] hover:shadow-[0_15px_40px_rgba(13,148,136,0.6)]"
                            href={slide.href}
                          >
                            Hemen Oku
                            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                          </Link>
                          <Link
                            className="rounded-full border border-white/20 bg-white/5 px-8 py-4 text-base font-medium backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/10"
                            href="/blog"
                          >
                            Tüm İçerikler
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

      {/* Modern Navigation */}
      <div className="mt-8 flex items-center justify-between px-4 lg:px-8">
        <div className="flex items-center gap-3">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              aria-label={`Slide ${index + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500 ease-out",
                selectedIndex === index
                  ? "w-12 bg-[var(--color-accent)] shadow-[0_0_12px_rgba(13,148,136,0.6)]"
                  : "w-3 bg-[var(--color-border)] hover:bg-[var(--color-text-muted)]",
              )}
              onClick={() => emblaApi?.scrollTo(index)}
              type="button"
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            aria-label="Önceki slide"
            className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border)] bg-white/50 text-[var(--color-primary)] backdrop-blur-sm transition-all hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white hover:shadow-[0_8px_20px_rgba(13,148,136,0.3)]"
            onClick={() => emblaApi?.scrollPrev()}
            type="button"
          >
            <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-0.5" />
          </button>
          <button
            aria-label="Sonraki slide"
            className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border)] bg-white/50 text-[var(--color-primary)] backdrop-blur-sm transition-all hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white hover:shadow-[0_8px_20px_rgba(13,148,136,0.3)]"
            onClick={() => emblaApi?.scrollNext()}
            type="button"
          >
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}

