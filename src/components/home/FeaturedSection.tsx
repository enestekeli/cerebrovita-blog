import { PostCard } from "@/components/blog/PostCard";
import type { PublicPost } from "@/lib/content";

export function FeaturedSection({ posts }: { posts: PublicPost[] }) {
  if (posts.length === 0) {
    return (
      <section className="section-spacing">
        <div className="editorial-panel p-10 text-center">
          <p className="eyebrow">Editör Seçimi</p>
          <p className="mx-auto max-w-2xl text-sm leading-8 text-[var(--color-text-muted)] md:text-base">
            Editör seçimi alanı, yayın akışı oturduğunda haftanın kapak dosyası ve çapraz okuma
            önerileriyle dolacak.
          </p>
        </div>
      </section>
    );
  }

  const [hero, heroSecond, ...secondary] = posts;

  return (
    <section className="section-spacing">
      <div className="mb-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end">
        <div>
          <p className="eyebrow">Öne Çıkanlar</p>
          <h2 className="section-title">Haftanın editöryal akışı</h2>
        </div>
        <p className="text-sm leading-8 text-[var(--color-text-muted)]">
          Gündemi tek başlıkla değil, birbirini tamamlayan dosyalarla okuyan bir akış. Sol tarafta
          ana dosya, yanında ise aynı hafta içinde bağlam kuran tamamlayıcı yazılar yer alıyor.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(340px,0.8fr)]">
        <div className="flex flex-col gap-6">
          <PostCard featured post={hero} priority />
          {heroSecond ? (
            <div className="rounded-[1.75rem] border border-[var(--color-border)] bg-white p-4 shadow-[0_8px_32px_rgba(15,23,42,0.06)] md:p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                İkinci okuma
              </p>
              <PostCard post={heroSecond} />
            </div>
          ) : null}
        </div>

        <div className="grid gap-6">
          {secondary.map((post, index) => (
            <div
              key={post.id}
              className="rounded-[1.75rem] border border-[var(--color-border)] bg-white p-4 shadow-[0_8px_32px_rgba(15,23,42,0.05)] md:p-5"
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                Dosya notu 0{index + 1}
              </p>
              <PostCard post={post} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
