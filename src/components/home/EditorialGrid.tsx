import { ArrowRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { PublicPost } from "@/lib/content";
import { excerptFromHtml, formatDate, isInternalImageProxy } from "@/lib/utils";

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
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.65fr)_minmax(240px,0.35fr)]">

        {/* Hero */}
        <Link
          className="group relative flex min-h-[460px] overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(15,23,42,0.18)] transition duration-500 hover:shadow-[0_28px_80px_rgba(15,23,42,0.24)] lg:min-h-[540px]"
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
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(135deg, ${hero.category?.color ?? "#0D9488"}33, ${hero.category?.color ?? "#0D9488"}77)`,
                }}
              />
            )}
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,10,20,0.96)_0%,rgba(5,10,20,0.48)_42%,rgba(5,10,20,0.05)_100%)]" />
          <div
            aria-hidden
            className="pointer-events-none absolute right-6 top-4 font-display text-[130px] font-black leading-none text-white/[0.05] select-none"
          >
            01
          </div>
          <div className="relative z-10 mt-auto w-full p-7 md:p-10">
            {hero.category && (
              <span
                className="mb-4 inline-flex rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white"
                style={{ backgroundColor: hero.category.color }}
              >
                {hero.category.name}
              </span>
            )}
            <h2 className="font-display mb-3 max-w-2xl text-2xl font-black leading-tight text-white md:text-[2rem]">
              {hero.title}
            </h2>
            <p className="mb-6 max-w-xl line-clamp-2 text-sm leading-7 text-white/70">
              {heroExcerpt}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs text-white/50">
                <CalendarDays className="h-3.5 w-3.5" />
                {formatDate(hero.createdAt)}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-sm transition duration-300 group-hover:bg-[var(--color-accent)]">
                Yazıyı oku
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </Link>

        {/* Secondary image cards */}
        {secondary.length > 0 && (
          <div className="flex flex-col gap-3">
            {secondary.map((post, i) => {
              const shouldBypass = isInternalImageProxy(post.featuredImage);
              return (
                <Link
                  key={post.id}
                  className="group relative flex flex-1 overflow-hidden rounded-2xl shadow-[0_4px_24px_rgba(15,23,42,0.10)] transition duration-300 hover:shadow-[0_12px_40px_rgba(15,23,42,0.16)]"
                  href={`/blog/${post.slug}`}
                >
                  <div className="absolute inset-0 bg-[var(--color-primary)]">
                    {post.featuredImage ? (
                      <Image
                        alt={post.title}
                        className="object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        src={post.featuredImage}
                        unoptimized={shouldBypass}
                      />
                    ) : (
                      <div
                        className="absolute inset-0"
                        style={{
                          background: `linear-gradient(135deg, ${post.category?.color ?? "#0D9488"}55, ${post.category?.color ?? "#0D9488"}99)`,
                        }}
                      />
                    )}
                  </div>
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,10,20,0.92)_0%,rgba(5,10,20,0.28)_60%,transparent_100%)]" />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute right-4 top-3 font-display text-5xl font-black leading-none text-white/10 select-none"
                  >
                    0{i + 2}
                  </div>
                  <div className="relative z-10 mt-auto w-full p-4 md:p-5">
                    {post.category && (
                      <span
                        className="mb-1.5 inline-block text-[10px] font-bold uppercase tracking-[0.14em]"
                        style={{ color: post.category.color }}
                      >
                        {post.category.name}
                      </span>
                    )}
                    <h3 className="font-display line-clamp-2 text-sm font-bold leading-snug text-white md:text-[15px]">
                      {post.title}
                    </h3>
                    <span className="mt-2 flex items-center gap-1.5 text-[10px] text-white/50">
                      <CalendarDays className="h-3 w-3" />
                      {formatDate(post.createdAt)}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Newspaper text layer ─────────────────────────────────── */}
      {columns.length > 0 && (
        <div className="mt-3 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-border)]">
          <div
            className={`grid gap-px ${
              columns.length >= 4
                ? "sm:grid-cols-2 lg:grid-cols-4"
                : columns.length === 3
                  ? "sm:grid-cols-3"
                  : "sm:grid-cols-2"
            }`}
          >
            {columns.map((post) => {
              const excerpt = post.excerpt || excerptFromHtml(post.content);
              return (
                <Link
                  key={post.id}
                  className="group flex flex-col bg-white p-5 transition-colors hover:bg-[var(--color-bg-soft)] md:p-6"
                  href={`/blog/${post.slug}`}
                >
                  {post.category && (
                    <span
                      className="inline-flex w-fit rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em]"
                      style={{
                        color: post.category.color,
                        backgroundColor: `${post.category.color}18`,
                      }}
                    >
                      {post.category.name}
                    </span>
                  )}
                  <h3 className="font-display mt-3 line-clamp-3 flex-1 text-sm font-bold leading-snug text-[var(--color-primary)] md:text-[15px]">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-6 text-[var(--color-text-muted)]">
                    {excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[10px] text-[var(--color-text-muted)]">
                      <CalendarDays className="h-3 w-3" />
                      {formatDate(post.createdAt)}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--color-accent)] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
