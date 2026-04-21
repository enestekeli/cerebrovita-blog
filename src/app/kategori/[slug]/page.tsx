import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/blog/PostCard";
import { Pagination } from "@/components/blog/Pagination";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Container } from "@/components/layout/Container";
import { getPostsByCategory } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const result = await getPostsByCategory(params.slug, 1, 9);

  if (!result) {
    return { title: "Kategori Bulunamadı" };
  }

  const description =
    result.category.description || `${result.category.name} kategorisine ait blog içerikleri.`;

  return {
    title: result.category.name,
    description,
    alternates: { canonical: `/kategori/${params.slug}` },
    openGraph: {
      title: `${result.category.name} | Cerebrovita`,
      description,
      url: absoluteUrl(`/kategori/${params.slug}`),
      type: "website",
    },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams?: { page?: string };
}) {
  const page = Number(searchParams?.page ?? "1");
  const currentPage = Number.isNaN(page) || page < 1 ? 1 : page;
  const result = await getPostsByCategory(params.slug, currentPage, 9);

  if (!result) {
    notFound();
  }

  return (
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
  );
}
