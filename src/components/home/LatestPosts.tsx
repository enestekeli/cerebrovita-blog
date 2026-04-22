import { ArrowRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { PublicPost } from "@/lib/content";
import { excerptFromHtml, formatDate, isInternalImageProxy } from "@/lib/utils";

export function LatestPosts({ posts }: { posts: PublicPost[] }) {
  if (posts.length === 0) return null;

  return (
    <section className="section-spacing">
      {/* Section header */}
      <div className="mb-7 flex items-center justify-between border-b border-[var(--color-border)] pb-4">
        <div className="flex items-center gap-3">
          <span className="h-5 w-1 rounded-full bg-[var(--color-accent)]" />
          <h2 className="font-display text-xl font-bold tracking-tight text-[var(--color-primary)]">
            Son Yazılar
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

      {/* Editorial numbered list */}
      <div className="divide-y divide-[var(--color-border)]">
        {posts.map((post, index) => {
          const excerpt = post.excerpt || excerptFromHtml(post.content);
          const shouldBypass = isInternalImageProxy(post.featuredImage);

          return (
            <Link
              key={post.id}
              className="group flex items-center gap-5 py-5 transition-colors hover:bg-[var(--color-bg-soft)] md:gap-7 md:py-6"
              href={`/blog/${post.slug}`}
            >
              {/* Editorial number */}
              <span
                className="font-display w-10 shrink-0 text-center text-2xl font-black leading-none transition-colors group-hover:text-[var(--color-accent)] md:w-14 md:text-3xl"
                style={{ color: "var(--color-border)" }}
                aria-hidden
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Text content */}
              <div className="min-w-0 flex-1">
                {post.category && (
                  <span
                    className="mb-1.5 inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em]"
                    style={{
                      color: post.category.color,
                      backgroundColor: `${post.category.color}18`,
                    }}
                  >
                    {post.category.name}
                  </span>
                )}
                <h3 className="font-display line-clamp-2 text-base font-bold leading-snug text-[var(--color-primary)] md:text-lg">
                  {post.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 hidden text-sm leading-7 text-[var(--color-text-muted)] md:block">
                  {excerpt}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[var(--color-text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {formatDate(post.createdAt)}
                  </span>
                  <span className="hidden items-center gap-1.5 font-semibold text-[var(--color-accent-darker)] transition-gap md:inline-flex">
                    Devamını oku
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>

              {/* Thumbnail */}
              {post.featuredImage && (
                <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl md:h-24 md:w-32">
                  <Image
                    alt={post.title}
                    className="object-cover transition duration-500 group-hover:scale-105"
                    fill
                    sizes="128px"
                    src={post.featuredImage}
                    unoptimized={shouldBypass}
                  />
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
