import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/blog/PostCard";
import { Pagination } from "@/components/blog/Pagination";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Container } from "@/components/layout/Container";
import { getPostsByCategory } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";
import { jsonLdScriptContent } from "@/lib/utils";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const result = await getPostsByCategory(slug, 1, 9);

  if (!result) {
    return { title: "Kategori Bulunamadı" };
  }

  const description =
    result.category.description || `${result.category.name} kategorisine ait blog içerikleri.`;

  return {
    title: result.category.name,
    description,
    alternates: { canonical: `/kategori/${slug}` },
    openGraph: {
      title: `${result.category.name} | Bilişsel Rehber`,
      description,
      url: absoluteUrl(`/kategori/${slug}`),
      type: "website",
    },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ page?: string }>;
}) {
  const [{ slug }, resolvedSearchParams] = await Promise.all([params, searchParams]);
  const page = Number(resolvedSearchParams?.page ?? "1");
  const currentPage = Number.isNaN(page) || page < 1 ? 1 : page;
  const result = await getPostsByCategory(slug, currentPage, 9);

  if (!result) {
    notFound();
  }

  const categorySchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${result.category.name} | Bilişsel Rehber`,
    description: result.category.description || `${result.category.name} kategorisindeki yazılar.`,
    url: absoluteUrl(`/kategori/${result.category.slug}`),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: result.posts.map((post, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: absoluteUrl(`/blog/${post.slug}`),
        name: post.title,
      })),
    },
  };

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: jsonLdScriptContent(categorySchema) }} type="application/ld+json" />
      <Container className="section-spacing">
      <Breadcrumb
        items={[
          { label: "Anasayfa", href: "/" },
          { label: "Kategoriler", href: "/blog" },
          { label: result.category.name },
        ]}
      />

      <div className="mb-12 max-w-3xl space-y-4">
        <p className="eyebrow">Kategori</p>
        <h1 className="section-title">{result.category.name}</h1>
        <p className="text-base leading-8 text-[var(--color-text-muted)]">
          {result.category.description ||
            `${result.category.name} kategorisindeki yayımlanmış yazılar burada listelenir.`}
        </p>
      </div>

      {result.posts.length > 0 ? (
        <>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {result.posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          <Pagination
            basePath={`/kategori/${result.category.slug}`}
            currentPage={result.currentPage}
            totalPages={result.totalPages}
          />
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-bg-soft)] p-10 text-center text-[var(--color-text-muted)]">
          Bu kategoride gösterilecek yazı bulunamadı.
        </div>
      )}
    </Container>
    </>
  );
}
