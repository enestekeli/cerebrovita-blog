"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import { Link } from "next-view-transitions";
import type { PublicPost } from "@/lib/content";
import { excerptFromHtml, formatDate, isInternalImageProxy } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function EditorialGrid({
  featured,
  latest,
}: {
  featured: PublicPost[];
  latest: PublicPost[];
}) {
  const hero = featured[0] ?? latest[0] ?? null;
  if (!hero) return null;

  const secondary = featured.slice(1, 3);
  const shownIds = new Set([hero.id, ...secondary.map((p) => p.id)]);
  const columns = latest.filter((p) => !shownIds.has(p.id)).slice(0, 4);

  const heroExcerpt = hero.excerpt || excerptFromHtml(hero.content);
  const shouldBypassHero = isInternalImageProxy(hero.featuredImage);

  return (
    <section className="relative py-12 md:py-24">
      {/* ── Image layer ─────────────────────────────────────────── */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(280px,0.35fr)]">

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease }}
        >
          <Link
            className="group relative flex min-h-[500px] overflow-hidden rounded-[2.5rem] shadow-[0_30px_80px_rgba(15,23,42,0.15)] transition-all duration-700 hover:shadow-[0_40px_100px_rgba(15,23,42,0.2)] lg:min-h-[640px]"
            href={`/blog/${hero.slug}`}
          >
            <div
              className="absolute inset-0 bg-[var(--color-primary)]"
              style={{ viewTransitionName: `post-img-${hero.id}` } as React.CSSProperties}
            >
              {hero.featuredImage ? (
                <Image
                  alt={hero.title}
                  className="object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  src={hero.featuredImage}
                  unoptimized={shouldBypassHero}
                />
              ) : (
                <div
                  className="absolute inset-0 transition-transform duration-[1.5s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${hero.category?.color ?? "#0D9488"}33, ${hero.category?.color ?? "#0D9488"}77)`,
                  }}
                />
              )}
            </div>
            {/* Softer, more blended gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(5,10,20,0.9)] via-[rgba(5,10,20,0.4)] to-transparent" />
            
            <div className="relative z-10 mt-auto flex w-full flex-col justify-end p-8 md:p-12 lg:p-16">
              {hero.category && (
                <span
                  className="mb-6 inline-flex w-fit rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md"
                  style={{ backgroundColor: `${hero.category.color}99` }}
                >
                  {hero.category.name}
                </span>
              )}
              <h2
                className="font-display mb-4 max-w-3xl text-3xl font-black leading-tight tracking-tight text-white md:text-4xl lg:text-[2.75rem]"
                style={{ viewTransitionName: `post-title-${hero.id}` } as React.CSSProperties}
              >
                {hero.title}
              </h2>
              <p className="mb-8 max-w-2xl line-clamp-2 text-base leading-relaxed text-white/75 md:text-lg">
                {heroExcerpt}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-white/60">
                  <CalendarDays className="h-4 w-4" />
                  {formatDate(hero.createdAt)}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[var(--color-primary)] transition-all duration-300 group-hover:bg-[var(--color-accent)] group-hover:text-white group-hover:shadow-[0_8px_20px_rgba(13,148,136,0.4)]">
                  Yazıyı oku
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Secondary image cards — stagger from right */}
        {secondary.length > 0 && (
          <div className="flex flex-col gap-6">
            {secondary.map((post, i) => {
              const shouldBypass = isInternalImageProxy(post.featuredImage);
              return (
                <motion.div
                  key={post.id}
                  className="flex flex-1"
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: 0.15 + i * 0.15, ease }}
                >
                  <Link
                    className="group relative flex flex-1 overflow-hidden rounded-[2rem] shadow-[0_12px_40px_rgba(15,23,42,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.15)]"
                    href={`/blog/${post.slug}`}
                  >
                    <div
                      className="absolute inset-0 bg-[var(--color-primary)]"
                      style={{ viewTransitionName: `post-img-${post.id}` } as React.CSSProperties}
                    >
                      {post.featuredImage ? (
                        <Image
                          alt={post.title}
                          className="object-cover opacity-90 transition-transform duration-[1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:opacity-100"
                          fill
                          sizes="(max-width: 1024px) 50vw, 25vw"
                          src={post.featuredImage}
                          unoptimized={shouldBypass}
                        />
                      ) : (
                        <div
                          className="absolute inset-0 transition-transform duration-[1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                          style={{
                            background: `linear-gradient(135deg, ${post.category?.color ?? "#0D9488"}55, ${post.category?.color ?? "#0D9488"}99)`,
                          }}
                        />
                      )}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(5,10,20,0.95)] via-[rgba(5,10,20,0.3)] to-transparent" />
                    
                    <div className="relative z-10 mt-auto flex w-full flex-col p-6 md:p-8">
                      {post.category && (
                        <span
                          className="mb-3 inline-block text-[11px] font-bold uppercase tracking-[0.18em]"
                          style={{ color: post.category.color }}
                        >
                          {post.category.name}
                        </span>
                      )}
                      <h3 className="font-display line-clamp-2 text-lg font-black leading-snug tracking-tight text-white md:text-xl">
                        {post.title}
                      </h3>
                      <span className="mt-4 flex items-center gap-2 text-xs font-medium text-white/50">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {formatDate(post.createdAt)}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Newspaper text layer — borderless, organic ───────────────────── */}
      {columns.length > 0 && (
        <div
          className={`mt-16 grid gap-8 ${
            columns.length >= 4
              ? "sm:grid-cols-2 lg:grid-cols-4"
              : columns.length === 3
                ? "sm:grid-cols-3"
                : "sm:grid-cols-2"
          }`}
        >
          {columns.map((post, i) => {
            const excerpt = post.excerpt || excerptFromHtml(post.content);
            return (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease }}
              >
                <Link
                  className="group relative flex h-full flex-col rounded-[2rem] p-6 transition-all duration-500 hover:-translate-y-2 hover:bg-white/50 hover:shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
                  href={`/blog/${post.slug}`}
                >
                  {/* Subtle hover background effect instead of hard borders */}
                  <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-b from-white/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  
                  {post.category && (
                    <span
                      className="inline-flex w-fit rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em]"
                      style={{
                        color: post.category.color,
                        backgroundColor: `${post.category.color}15`,
                      }}
                    >
                      {post.category.name}
                    </span>
                  )}
                  <h3 className="font-display mt-5 line-clamp-3 flex-1 text-lg font-black leading-snug tracking-tight text-[var(--color-primary)] transition-colors group-hover:text-[var(--color-accent)] md:text-xl">
                    {post.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {excerpt}
                  </p>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--color-text-muted)] transition-colors group-hover:text-[var(--color-primary)]">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {formatDate(post.createdAt)}
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)] opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
