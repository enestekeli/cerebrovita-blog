"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { useState } from "react";
import type { PublicPost } from "@/lib/content";
import { formatDate, isInternalImageProxy } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function EditorialGrid({
  featured,
  latest,
}: {
  featured: PublicPost[];
  latest: PublicPost[];
}) {
  // Combine unique posts
  const allPostsMap = new Map<number, PublicPost>();
  [...featured, ...latest].forEach(p => allPostsMap.set(p.id, p));
  const posts = Array.from(allPostsMap.values()).slice(0, 6);

  const [activePostId, setActivePostId] = useState<number>(posts[0]?.id || 0);

  if (posts.length === 0) return null;

  const activePost = posts.find(p => p.id === activePostId) || posts[0];

  return (
    <section className="section-spacing">
      <div className="mb-8 md:mb-12">
        <h2 className="font-display text-3xl font-black tracking-tight text-[var(--color-primary)] md:text-5xl">
          Öne Çıkanlar
        </h2>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16 xl:grid-cols-[1.2fr_1fr]">
        
        {/* Left Side: Sticky Image Reveal (Hidden on Mobile, Visible on lg) */}
        <div className="hidden lg:block lg:sticky lg:top-32 h-[600px]">
          <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-slate-100 shadow-[0_20px_60px_rgba(15,23,42,0.1)]">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={activePost.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                {activePost.featuredImage ? (
                  <Image
                    alt={activePost.title}
                    className="object-cover"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    src={activePost.featuredImage}
                    unoptimized={isInternalImageProxy(activePost.featuredImage)}
                  />
                ) : (
                  <div
                    className="h-full w-full"
                    style={{
                      background: `linear-gradient(135deg, ${activePost.category?.color ?? "#0D9488"}33, ${activePost.category?.color ?? "#0D9488"}77)`,
                    }}
                  />
                )}
                {/* Soft gradient overlay to make image feel premium */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
                <div className="absolute bottom-8 left-8 right-8">
                   <Link
                    href={`/blog/${activePost.slug}`}
                    className="group inline-flex items-center gap-2 rounded-full bg-white/20 px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:bg-[var(--color-accent)] hover:shadow-[0_8px_20px_rgba(13,148,136,0.3)]"
                  >
                    Makaleye Git
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side: Interactive List with Internal Scroll */}
        <div className="flex flex-col border-t border-[var(--color-border)] lg:border-t-0 lg:h-[600px] lg:overflow-y-auto lg:pr-4 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-200 hover:[&::-webkit-scrollbar-thumb]:bg-slate-300">
          {posts.map((post, index) => {
            const isActive = activePostId === post.id;
            const delay = index * 0.1;

            return (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay }}
                onMouseEnter={() => setActivePostId(post.id)}
                className="group relative border-b border-[var(--color-border)]"
              >
                <Link href={`/blog/${post.slug}`} className="block py-6 lg:py-8">
                  
                  {/* Mobile Image (Hidden on Desktop) */}
                  <div className="mb-6 block h-[240px] w-full overflow-hidden rounded-2xl bg-slate-100 lg:hidden">
                    {post.featuredImage ? (
                      <Image
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        width={600}
                        height={400}
                        src={post.featuredImage}
                        unoptimized={isInternalImageProxy(post.featuredImage)}
                      />
                    ) : (
                      <div
                        className="h-full w-full"
                        style={{
                          background: `linear-gradient(135deg, ${post.category?.color ?? "#0D9488"}33, ${post.category?.color ?? "#0D9488"}77)`,
                        }}
                      />
                    )}
                  </div>

                  <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-center">
                    {/* Category Label */}
                    <div className="w-full shrink-0 lg:w-32">
                      <span
                        className="inline-flex text-[11px] font-bold uppercase tracking-[0.2em] transition-colors"
                        style={{ color: isActive ? post.category?.color || 'var(--color-accent)' : 'var(--color-text-muted)' }}
                      >
                        {post.category?.name || "Genel"}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      className={cn(
                        "font-display flex-1 text-xl font-bold leading-snug tracking-tight transition-all duration-300 md:text-2xl lg:text-3xl",
                        isActive ? "text-[var(--color-primary)] lg:translate-x-2" : "text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)]"
                      )}
                    >
                      {post.title}
                    </h3>

                    {/* Date / Arrow */}
                    <div className="mt-2 flex w-full items-center justify-between lg:mt-0 lg:w-auto lg:shrink-0 lg:flex-col lg:items-end lg:justify-center">
                      <span className="text-xs font-semibold text-[var(--color-text-muted)] lg:mb-2">
                        {formatDate(post.createdAt)}
                      </span>
                      <div
                        className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300",
                          isActive
                            ? "bg-[var(--color-accent)] text-white shadow-md lg:-translate-x-2"
                            : "bg-transparent text-transparent group-hover:bg-[var(--color-border)] group-hover:text-[var(--color-primary)]"
                        )}
                      >
                        <ArrowRight className={cn("h-4 w-4", isActive && "translate-x-0.5")} />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
