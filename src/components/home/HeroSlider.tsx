"use client";

import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { PublicPost } from "@/lib/content";
import { cn, excerptFromHtml } from "@/lib/utils";

export function HeroSlider({ posts }: { posts: PublicPost[] }) {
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

  if (posts.length === 0) return null;

  return (
    <section className="section-spacing pt-4 md:pt-8">
      <div
        className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-primary)] shadow-[0_8px_30px_rgba(15,23,42,0.08)]"
        ref={emblaRef}
      >
        <div className="flex">
          {posts.map((post, slideIndex) => {
            const excerpt = post.excerpt || excerptFromHtml(post.content);
            return (
              <div key={post.id} className="relative min-w-0 flex-[0_0_100%]">
                <div className="relative min-h-[400px] overflow-hidden md:min-h-[460px] lg:min-h-[540px]">
                  {post.featuredImage && (
                    <Image
                      alt={post.title}
                      className="animate-ken-burns object-cover"
                      fill
                      priority
                      sizes="100vw"
                      src={post.featuredImage}
                    />
                  )}
                  {/* Elegant overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[rgba(15,23,42,0.92)] via-[rgba(15,23,42,0.5)] to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,23,42,0.8)] via-transparent to-transparent" />

                  <div
                    aria-hidden
                    className="pointer-events-none absolute right-8 top-1/2 -translate-y-1/2 font-display text-[140px] font-black leading-none text-white/[0.03] select-none hidden lg:block lg:text-[200px]"
                  >
                    {String(slideIndex + 1).padStart(2, "0")}
                  </div>

                  {/* Animated text content */}
                  <div className="relative z-10 flex h-full min-h-[400px] flex-col justify-end p-6 md:p-12 lg:min-h-[540px]">
                    <AnimatePresence mode="wait">
                      {selectedIndex === slideIndex && (
                        <motion.div
                          key={post.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          className="max-w-3xl space-y-5"
                        >
                          {post.category && (
                            <motion.span
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              className="inline-flex rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-white"
                              style={{ backgroundColor: post.category.color }}
                            >
                              {post.category.name}
                            </motion.span>
                          )}

                          <motion.h1
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                            className="font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl lg:text-5xl"
                          >
                            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                          </motion.h1>

                          <motion.p
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="max-w-xl line-clamp-2 text-sm leading-relaxed text-white/80 md:text-base lg:text-lg"
                          >
                            {excerpt}
                          </motion.p>

                          <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="flex flex-wrap items-center gap-3 pt-2"
                          >
                            <Link
                              className="group flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-accent-dark)] hover:shadow-md"
                              href={`/blog/${post.slug}`}
                            >
                              Yazıyı Oku
                              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modern Navigation */}
      <div className="mt-5 flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          {posts.map((post, index) => (
            <button
              key={post.id}
              aria-label={`Slide ${index + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500 ease-out",
                selectedIndex === index
                  ? "w-8 bg-[var(--color-accent)]"
                  : "w-2 bg-[var(--color-border)] hover:bg-[var(--color-text-muted)]",
              )}
              onClick={() => emblaApi?.scrollTo(index)}
              type="button"
            />
          ))}
          <span className="ml-3 font-display text-xs font-bold tabular-nums text-[var(--color-text-muted)]">
            {String(selectedIndex + 1).padStart(2, "0")} / {String(posts.length).padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            aria-label="Önceki slide"
            className="group inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-soft)] text-[var(--color-primary)] shadow-sm transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:shadow"
            onClick={() => emblaApi?.scrollPrev()}
            type="button"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          </button>
          <button
            aria-label="Sonraki slide"
            className="group inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-soft)] text-[var(--color-primary)] shadow-sm transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:shadow"
            onClick={() => emblaApi?.scrollNext()}
            type="button"
          >
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}


