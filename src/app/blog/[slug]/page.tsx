import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, UserRound } from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Container } from "@/components/layout/Container";
import { PostContent } from "@/components/blog/PostContent";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { getPostBySlug, getRelatedPosts } from "@/lib/content";
import { formatDate, excerptFromHtml, readingTime } from "@/lib/utils";
import { ReadingProgressBar } from "@/components/blog/ReadingProgressBar";
import { ParallaxHero } from "@/components/blog/ParallaxHero";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    return { title: "Yazi Bulunamadi" };
  }

  const description = post.excerpt || excerptFromHtml(post.content);

  return {
    title: post.title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description,
      url: `/blog/${post.slug}`,
      images: post.featuredImage ? [post.featuredImage] : [],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPostBySlug(params.slug);

  if (!post || post.status !== "PUBLISHED") {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(post.id, post.categoryId);
  const description = post.excerpt || excerptFromHtml(post.content);
  const mins = readingTime(post.content);
  const authorInitial = (post.author?.name ?? "C").slice(0, 1).toUpperCase();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description,
    image: post.featuredImage ? [post.featuredImage] : [],
    datePublished: post.createdAt.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    author: {
      "@type": "Person",
      name: post.author?.name ?? "Cerebrovita",
    },
  };

  return (
    <>
      <ReadingProgressBar />
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        type="application/ld+json"
      />

      {/* Hero Görsel */}
      {post.featuredImage && (
        <ParallaxHero alt={post.title} src={post.featuredImage} />
      )}

      <Container className={post.featuredImage ? "pt-8 pb-14 md:pb-20" : "section-spacing"}>
        {/* Breadcrumb */}
        <div className="mx-auto max-w-3xl">
          <Breadcrumb
            items={[
              { label: "Anasayfa", href: "/" },
              { label: "Blog", href: "/blog" },
              ...(post.category
                ? [{ label: post.category.name, href: `/kategori/${post.category.slug}` }]
                : []),
              { label: post.title },
            ]}
          />
        </div>

        {/* Makale Başlığı */}
        <header className="mx-auto max-w-3xl space-y-6 pb-10">
          {/* Kategori */}
          {post.category && (
            <span
              className="inline-flex rounded-full border px-3 py-1 text-xs font-semibold"
              style={{
                backgroundColor: `${post.category.color}18`,
                borderColor: post.category.color,
                color: post.category.color,
              }}
            >
              {post.category.name}
            </span>
          )}

          {/* Başlık */}
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-[3.25rem]">
            {post.title}
          </h1>

          {/* Özet */}
          <p className="text-xl leading-8 text-[var(--color-text-muted)]">{description}</p>

          {/* Meta Bar */}
          <div className="flex flex-wrap items-center gap-5 border-y border-[var(--color-border)] py-5">
            <div className="flex items-center gap-3">
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                style={{ backgroundColor: "var(--color-accent)" }}
              >
                {authorInitial}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-[var(--color-primary)]">
                  {post.author?.name ?? "Cerebrovita"}
                </span>
                <span className="text-xs text-[var(--color-text-muted)]">Yazar</span>
              </div>
            </div>

            <div className="h-4 w-px bg-[var(--color-border)]" />

            <span className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-muted)]">
              <CalendarDays className="h-4 w-4" />
              {formatDate(post.createdAt)}
            </span>

            <div className="h-4 w-px bg-[var(--color-border)]" />

            <span className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-muted)]">
              <Clock className="h-4 w-4" />
              {mins} dk okuma
            </span>
          </div>
        </header>

        {/* İçerik */}
        <div className="mx-auto max-w-3xl">
          <PostContent content={post.content} />
        </div>

        {/* Makale sonu ayırıcı */}
        <div className="mx-auto mt-16 max-w-3xl">
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-[var(--color-border)]" />
            <span className="text-sm text-[var(--color-text-muted)]">— Son —</span>
            <div className="h-px flex-1 bg-[var(--color-border)]" />
          </div>
        </div>

        <RelatedPosts posts={relatedPosts} />
      </Container>
    </>
  );
}
