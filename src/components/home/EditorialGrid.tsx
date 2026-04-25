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
    <section className="section-spacing">
      {/* ── Image layer ─────────────────────────────────────────── */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(260px,0.5fr)]">

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease }}
        >
          <Link
            className="group relative flex min-h-[440px] overflow-hidden rounded-2xl shadow-[0_8px_30px_rgba(15,23,42,0.12)] transition-all duration-500 hover:shadow-[0_16px_40px_rgba(15,23,42,0.18)] lg:min-h-[500px]"
            href={`/blog/${hero.slug}`}
          >
            <div
              className="absolute inset-0 bg-[var(--color-primary)]"
              style={{ viewTransitionName: `post-img-${hero.id}` } as React.CSSProperties}
            >
              {hero.featuredImage ? (
                <Image
                  alt={hero.title}
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  src={hero.featuredImage}
                  unoptimized={shouldBypassHero}
                />
              ) : (
                <div
                  className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${hero.category?.color ?? "#0D9488"}33, ${hero.category?.color ?? "#0D9488"}77)`,
                  }}
                />
              )}
            </div>
            
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,10,20,0.95)_0%,rgba(5,10,20,0.35)_50%,transparent_100%)]" />
            
            <div className="relative z-10 mt-auto flex w-full flex-col justify-end p-8 md:p-10">
              {hero.category && (
                <span
                  className="mb-4 inline-flex w-fit rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur-sm"
                  style={{ backgroundColor: `${hero.category.color}D9` }}
                >
                  {hero.category.name}
                </span>
              )}
              <h2
                className="font-display mb-3 max-w-3xl text-2xl font-black leading-tight tracking-tight text-white md:text-3xl lg:text-4xl"
                style={{ viewTransitionName: `post-title-${hero.id}` } as React.CSSProperties}
              >
                {hero.title}
              </h2>
              <p className="mb-6 max-w-2xl line-clamp-2 text-sm leading-relaxed text-white/80 md:text-base">
                {heroExcerpt}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-white/70">
                  <CalendarDays className="h-4 w-4" />
                  {formatDate(hero.createdAt)}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-all duration-300 group-hover:bg-[var(--color-accent)] group-hover:shadow-[0_4px_16px_rgba(13,148,136,0.3)]">
                  Yazıyı Oku
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Secondary image cards */}
        {secondary.length > 0 && (
          <div className="flex flex-col gap-4">
            {secondary.map((post, i) => {
              const shouldBypass = isInternalImageProxy(post.featuredImage);
              return (
                <motion.div
                  key={post.id}
                  className="flex flex-1"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease }}
                >
                  <Link
                    className="group relative flex flex-1 overflow-hidden rounded-2xl shadow-[0_4px_20px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(15,23,42,0.12)]"
                    href={`/blog/${post.slug}`}
                  >
                    <div
                      className="absolute inset-0 bg-[var(--color-primary)]"
                      style={{ viewTransitionName: `post-img-${post.id}` } as React.CSSProperties}
                    >
                      {post.featuredImage ? (
                        <Image
                          alt={post.title}
                          className="object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                          fill
                          sizes="(max-width: 1024px) 50vw, 25vw"
                          src={post.featuredImage}
                          unoptimized={shouldBypass}
                        />
                      ) : (
                        <div
                          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
                          style={{
                            background: `linear-gradient(135deg, ${post.category?.color ?? "#0D9488"}55, ${post.category?.color ?? "#0D9488"}99)`,
                          }}
                        />
                      )}
                    </div>
                    <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,10,20,0.95)_0%,rgba(5,10,20,0.3)_60%,transparent_100%)]" />
                    
                    <div className="relative z-10 mt-auto flex w-full flex-col p-6">
                      {post.category && (
                        <span
                          className="mb-2 inline-block text-[10px] font-bold uppercase tracking-[0.15em]"
                          style={{ color: post.category.color }}
                        >
                          {post.category.name}
                        </span>
                      )}
                      <h3 className="font-display line-clamp-2 text-base font-bold leading-snug tracking-tight text-white md:text-lg">
                        {post.title}
                      </h3>
                      <span className="mt-3 flex items-center gap-1.5 text-xs font-medium text-white/60">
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

      {/* ── Newspaper text layer — sleek editorial cards ───────────────────── */}
      {columns.length > 0 && (
        <div
          className={`mt-6 grid gap-6 ${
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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease }}
              >
                <Link
                  className="group flex h-full flex-col rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_12px_32px_rgba(15,23,42,0.08)]"
                  href={`/blog/${post.slug}`}
                >
                  {post.category && (
                    <span
                      className="inline-flex w-fit rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em]"
                      style={{
                        color: post.category.color,
                        backgroundColor: `${post.category.color}15`,
                      }}
                    >
                      {post.category.name}
                    </span>
                  )}
                  <h3 className="font-display mt-4 line-clamp-3 flex-1 text-base font-bold leading-snug tracking-tight text-[var(--color-primary)] transition-colors group-hover:text-[var(--color-accent)] md:text-[1.1rem]">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {excerpt}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--color-text-muted)] transition-colors group-hover:text-[var(--color-primary)]">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {formatDate(post.createdAt)}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[var(--color-accent)] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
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
