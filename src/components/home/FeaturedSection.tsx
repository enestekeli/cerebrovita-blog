import { ArrowRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { PublicPost } from "@/lib/content";
import { excerptFromHtml, formatDate, isInternalImageProxy } from "@/lib/utils";

function ImagePlaceholder({ color }: { color?: string }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        background: `linear-gradient(135deg, ${color ?? "#0D9488"}22 0%, ${color ?? "#0D9488"}44 100%)`,
      }}
    />
  );
}

export function FeaturedSection({ posts }: { posts: PublicPost[] }) {
  if (posts.length === 0) return null;

  const [hero, ...rest] = posts;
  const secondary = rest.slice(0, 3);
  const heroExcerpt = hero.excerpt || excerptFromHtml(hero.content);
  const shouldBypassHero = isInternalImageProxy(hero.featuredImage);

  return (
    <section className="section-spacing">
      {/* Section header */}
      <div className="mb-7 flex items-center justify-between border-b border-[var(--color-border)] pb-4">
        <div className="flex items-center gap-3">
          <span className="h-5 w-1 rounded-full bg-[var(--color-accent)]" />
          <h2 className="font-display text-xl font-bold tracking-tight text-[var(--color-primary)]">
            Öne Çıkanlar
          </h2>
        </div>
        <Link
          className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
          href="/blog"
        >
          Tümünü gör
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Grid: large hero left, stacked cards right */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(300px,0.5fr)]">

        {/* Hero post */}
        <Link
          className="group relative flex min-h-[480px] overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(15,23,42,0.16)] transition duration-500 hover:shadow-[0_28px_80px_rgba(15,23,42,0.22)] lg:min-h-[560px]"
          href={`/blog/${hero.slug}`}
        >
          <div className="absolute inset-0 bg-[var(--color-primary)]">
            {hero.featuredImage ? (
              <Image
                alt={hero.title}
                className="object-cover transition duration-700 group-hover:scale-105"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 65vw"
                src={hero.featuredImage}
                unoptimized={shouldBypassHero}
              />
            ) : (
              <ImagePlaceholder color={hero.category?.color} />
            )}
          </div>

          {/* Cinematic gradient overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,10,20,0.96)_0%,rgba(5,10,20,0.55)_40%,rgba(5,10,20,0.08)_100%)]" />

          {/* Decorative editorial number */}
          <div
            className="absolute right-5 top-5 font-display text-[120px] font-black leading-none text-white/[0.06] select-none"
            aria-hidden
          >
            01
          </div>

          {/* Content */}
          <div className="relative z-10 mt-auto w-full p-7 md:p-10">
            {hero.category && (
              <span
                className="mb-4 inline-flex rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white"
                style={{ backgroundColor: hero.category.color }}
              >
                {hero.category.name}
              </span>
            )}
            <h3 className="font-display mb-3 max-w-2xl text-2xl font-black leading-tight text-white md:text-[2rem]">
              {hero.title}
            </h3>
            <p className="mb-6 max-w-xl line-clamp-2 text-sm leading-7 text-white/70">
              {heroExcerpt}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs text-white/50">
                <CalendarDays className="h-3.5 w-3.5" />
                {formatDate(hero.createdAt)}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-bg-soft)]/15 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-sm transition duration-300 group-hover:bg-[var(--color-accent)]">
                Yazıyı oku
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </Link>

        {/* Secondary posts stack */}
        <div className="flex flex-col gap-4">
          {secondary.map((post, index) => {
            const excerpt = post.excerpt || excerptFromHtml(post.content);
            const shouldBypass = isInternalImageProxy(post.featuredImage);

            return (
              <Link
                key={post.id}
                className="group flex flex-1 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] shadow-[0_4px_20px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--color-accent)]/40 hover:shadow-[0_12px_40px_rgba(15,23,42,0.11)]"
                href={`/blog/${post.slug}`}
              >
                {/* Thumbnail */}
                <div className="relative w-24 shrink-0 overflow-hidden bg-[var(--color-bg-soft)] sm:w-28">
                  {post.featuredImage ? (
                    <Image
                      alt={post.title}
                      className="object-cover transition duration-500 group-hover:scale-110"
                      fill
                      sizes="112px"
                      src={post.featuredImage}
                      unoptimized={shouldBypass}
                    />
                  ) : (
                    <div
                      className="absolute inset-0"
                      style={{ backgroundColor: `${post.category?.color ?? "#0D9488"}1a` }}
                    />
                  )}
                </div>

                {/* Content */}
                <div className="flex min-w-0 flex-col justify-between p-4">
                  <div>
                    <div className="mb-2 flex items-center gap-2.5">
                      <span
                        className="font-display text-2xl font-black leading-none"
                        style={{ color: `${post.category?.color ?? "var(--color-border)"}50` }}
                        aria-hidden
                      >
                        0{index + 2}
                      </span>
                      {post.category && (
                        <span
                          className="text-[10px] font-bold uppercase tracking-[0.14em]"
                          style={{ color: post.category.color }}
                        >
                          {post.category.name}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display line-clamp-2 text-sm font-bold leading-snug text-[var(--color-primary)]">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-6 text-[var(--color-text-muted)]">
                      {excerpt}
                    </p>
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1 text-[10px] text-[var(--color-text-muted)]">
                    <CalendarDays className="h-3 w-3" />
                    {formatDate(post.createdAt)}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
