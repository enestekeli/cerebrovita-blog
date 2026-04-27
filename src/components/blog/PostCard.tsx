import { ArrowRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import { Link } from "next-view-transitions";
import type { PublicPost } from "@/lib/content";
import { excerptFromHtml, formatDate, isInternalImageProxy } from "@/lib/utils";

function Placeholder({ title }: { title: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(135deg,#ecf6f4,#f9fbfc)] px-6 text-center text-sm font-medium text-[var(--color-text-muted)]">
      {title}
    </div>
  );
}

export function PostCard({
  post,
  priority = false,
  featured = false,
}: {
  post: PublicPost;
  priority?: boolean;
  featured?: boolean;
}) {
  const excerpt = post.excerpt || excerptFromHtml(post.content);
  const shouldBypassOptimizer = isInternalImageProxy(post.featuredImage);

  if (featured) {
    return (
      <Link
        className="group relative flex h-[420px] overflow-hidden rounded-[1.75rem] shadow-[0_18px_52px_rgba(15,23,42,0.14)] transition duration-500 hover:shadow-[0_22px_64px_rgba(15,23,42,0.18)]"
        href={`/blog/${post.slug}`}
      >
        <div
          className="absolute inset-0 bg-[var(--color-bg-soft)]"
          style={{ viewTransitionName: `post-img-${post.id}` } as React.CSSProperties}
        >
          {post.featuredImage ? (
            <Image
              alt={post.title}
              className="object-cover transition duration-700 group-hover:scale-105"
              fill
              priority={priority}
              sizes="(max-width: 1024px) 100vw, 60vw"
              src={post.featuredImage}
              unoptimized={shouldBypassOptimizer}
            />
          ) : (
            <Placeholder title={post.title} />
          )}
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,10,20,0.92)_0%,rgba(5,10,20,0.40)_50%,rgba(5,10,20,0.08)_100%)]" />

        <div className="relative z-10 mt-auto w-full space-y-4 p-7">
          {post.category ? (
            <span
              className="inline-flex rounded-full border px-3 py-1 text-xs font-semibold"
              style={{
                backgroundColor: `${post.category.color}30`,
                borderColor: `${post.category.color}80`,
                color: "#ffffff",
              }}
            >
              {post.category.name}
            </span>
          ) : null}

          <h3
            className="font-display line-clamp-3 text-2xl font-bold leading-snug text-white md:text-3xl"
            style={{ viewTransitionName: `post-title-${post.id}` } as React.CSSProperties}
          >
            {post.title}
          </h3>
          <p className="line-clamp-2 max-w-2xl text-sm leading-7 text-white/75">{excerpt}</p>

          <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" />
              {formatDate(post.createdAt)}
            </span>
            <span className="inline-flex items-center gap-1.5 text-white/80">
              Yazıyı oku
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      className="group block overflow-hidden rounded-[1.5rem] border border-[var(--color-border)] bg-[var(--color-bg-soft)] shadow-[0_2px_16px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(15,23,42,0.11)]"
      href={`/blog/${post.slug}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-bg-soft)]">
        {post.featuredImage ? (
          <Image
            alt={post.title}
            className="object-cover transition duration-500 group-hover:scale-105"
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            src={post.featuredImage}
            unoptimized={shouldBypassOptimizer}
          />
        ) : (
          <Placeholder title={post.title} />
        )}
      </div>

      <div className="space-y-4 p-6">
        {post.category ? (
          <span
            className="inline-flex rounded-full border px-3 py-1 text-xs font-semibold"
            style={{
              backgroundColor: `${post.category.color}20`,
              borderColor: post.category.color,
              color: post.category.color,
            }}
          >
            {post.category.name}
          </span>
        ) : null}

        <div className="space-y-3">
          <h3 className="font-display line-clamp-2 text-xl font-bold leading-snug">{post.title}</h3>
          <p className="line-clamp-3 text-sm leading-7 text-[var(--color-text-muted)]">{excerpt}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--color-text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" />
            {formatDate(post.createdAt)}
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent-darker)]">
          Yazıyı aç
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
