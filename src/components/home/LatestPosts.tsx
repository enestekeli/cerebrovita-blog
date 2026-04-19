"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CalendarDays, ArrowRight } from "lucide-react";
import type { PublicPost } from "@/lib/content";
import { excerptFromHtml, formatDate } from "@/lib/utils";

export function LatestPosts({ posts }: { posts: PublicPost[] }) {
  const [activeId, setActiveId] = useState<number>(posts[0]?.id ?? -1);

  if (posts.length === 0) {
    return (
      <section className="section-spacing">
        <div className="rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-bg-soft)] p-10 text-center text-[var(--color-text-muted)]">
          Son yazılar veritabanı bağlantısı tamamlandığında burada listelenecek.
        </div>
      </section>
    );
  }

  return (
    <section className="section-spacing">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Son Yazılar</p>
          <h2 className="section-title">Güncel yayındaki içerikler</h2>
        </div>
        <Link
          className="hidden items-center gap-1.5 text-sm font-medium text-[var(--color-accent-darker)] transition-all hover:gap-2.5 md:inline-flex"
          href="/blog"
        >
          Tüm yazılar
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Masaüstü: yatay expanding cards */}
      <div
        className="hidden h-[460px] gap-2 md:flex"
        onMouseLeave={() => {/* aktif kart kalır */}}
      >
        {posts.map((post) => {
          const isActive = activeId === post.id;
          const excerpt = post.excerpt || excerptFromHtml(post.content);

          return (
            <div
              key={post.id}
              className="relative cursor-pointer overflow-hidden rounded-2xl transition-[flex] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
              style={{ flex: isActive ? 4 : 1 }}
              onMouseEnter={() => setActiveId(post.id)}
            >
              {/* Arka plan görseli */}
              <div className="absolute inset-0 bg-[var(--color-primary)]">
                {post.featuredImage ? (
                  <Image
                    alt={post.title}
                    className="object-cover opacity-70 transition-opacity duration-500"
                    fill
                    sizes="(max-width: 1280px) 50vw, 33vw"
                    src={post.featuredImage}
                  />
                ) : (
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{ backgroundColor: post.category?.color ?? "#0D9488" }}
                  />
                )}
              </div>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,10,20,0.92)_0%,rgba(5,10,20,0.45)_55%,rgba(5,10,20,0.15)_100%)]" />

              {/* Daraltılmış hâl: dikey kategori etiketi */}
              <div
                className="absolute inset-0 flex items-end justify-center pb-5 transition-opacity duration-300"
                style={{ opacity: isActive ? 0 : 1 }}
              >
                <span
                  className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.18em] text-white/60"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                >
                  {post.category?.name ?? "Cerebrovita"}
                </span>
              </div>

              {/* Genişlemiş hâl: içerik */}
              <div
                className="absolute inset-0 flex flex-col justify-end p-6 transition-opacity duration-300"
                style={{ opacity: isActive ? 1 : 0 }}
              >
                {post.category && (
                  <span
                    className="mb-3 inline-flex w-fit rounded-full border px-3 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: `${post.category.color}30`,
                      borderColor: `${post.category.color}80`,
                      color: "#fff",
                    }}
                  >
                    {post.category.name}
                  </span>
                )}

                <h3 className="font-display mb-2 line-clamp-2 text-xl font-bold leading-snug text-white">
                  {post.title}
                </h3>

                <p className="mb-4 line-clamp-2 text-sm leading-7 text-white/70">
                  {excerpt}
                </p>

                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-white/50">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {formatDate(post.createdAt)}
                  </span>
                  <Link
                    className="group/btn inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--color-accent-dark)] hover:shadow-[0_8px_20px_rgba(13,148,136,0.4)]"
                    href={`/blog/${post.slug}`}
                  >
                    Devamını Oku
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobil: basit dikey liste */}
      <div className="grid gap-4 md:hidden">
        {posts.map((post) => {
          const excerpt = post.excerpt || excerptFromHtml(post.content);
          return (
            <Link
              key={post.id}
              className="flex items-start gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              href={`/blog/${post.slug}`}
            >
              {post.featuredImage && (
                <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl">
                  <Image alt={post.title} className="object-cover" fill sizes="80px" src={post.featuredImage} />
                </div>
              )}
              <div className="min-w-0">
                {post.category && (
                  <span
                    className="mb-1 inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold"
                    style={{ color: post.category.color, backgroundColor: `${post.category.color}15` }}
                  >
                    {post.category.name}
                  </span>
                )}
                <p className="font-display line-clamp-2 text-sm font-bold leading-snug text-[var(--color-primary)]">
                  {post.title}
                </p>
                <p className="mt-1 line-clamp-1 text-xs text-[var(--color-text-muted)]">{excerpt}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
