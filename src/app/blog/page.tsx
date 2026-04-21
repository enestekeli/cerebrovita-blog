import type { Metadata } from "next";
import { PostCard } from "@/components/blog/PostCard";
import { Pagination } from "@/components/blog/Pagination";
import { Container } from "@/components/layout/Container";
import { getCategories, getPublishedPosts } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Bilgi Merkezi ve Uzman Yazıları",
  description: "Nöroloji, beslenme ve bağışıklık konularında güncel bilimsel makaleler, uzman görüşleri ve sağlıklı yaşam rehberleri.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Cerebrovita Bilgi Merkezi",
    description: "Sağlık profesyonelleri için editoryal blog akışı.",
    url: absoluteUrl("/blog"),
    type: "website",
  },
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams?: { page?: string };
}) {
  const page = Number(searchParams?.page ?? "1");
  const currentPage = Number.isNaN(page) || page < 1 ? 1 : page;

  const [{ posts, totalPages }, categories] = await Promise.all([
    getPublishedPosts({ page: currentPage, take: 9 }),
    getCategories(),
  ]);

  return (
    <Container className="section-spacing">
      {/* Başlık */}
      <div className="mb-10 max-w-3xl space-y-4">
        <p className="eyebrow">Tüm Yazılar</p>
        <h1 className="section-title">Sağlık profesyonelleri için editoryal blog akışı</h1>
        <p className="text-base leading-8 text-[var(--color-text-muted)]">
          Yayımlanmış tüm içerikler bu sayfada kategorilerden bağımsız olarak listelenir.
        </p>
      </div>

      {/* Kategori filtre pilleri */}
      {categories.length > 0 && (
        <div className="mb-10 flex flex-wrap gap-2">
          <a
            className="inline-flex items-center rounded-full bg-[var(--color-accent)] px-5 py-2 text-xs font-semibold text-white shadow-[0_4px_12px_rgba(13,148,136,0.3)] transition-all hover:bg-[var(--color-accent-dark)]"
            href="/blog"
          >
            Tümü
          </a>
          {categories.map((cat) => (
            <a
              key={cat.id}
              className="group inline-flex items-center rounded-full border border-black/5 bg-white px-5 py-2 text-xs font-semibold shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              href={`/kategori/${cat.slug}`}
              style={{
                color: cat.color,
              }}
            >
              <span 
                className="mr-2 h-2 w-2 rounded-full transition-transform group-hover:scale-125"
                style={{ backgroundColor: cat.color }} 
              />
              {cat.name}
            </a>
          ))}
        </div>
      )}

      {posts.length > 0 ? (
        <>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          <Pagination basePath="/blog" currentPage={currentPage} totalPages={totalPages} />
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-bg-soft)] p-10 text-center text-[var(--color-text-muted)]">
          Yayımlanmış yazı bulunamadı veya veritabanı bağlantısı henüz hazır değil.
        </div>
      )}
    </Container>
  );
}
