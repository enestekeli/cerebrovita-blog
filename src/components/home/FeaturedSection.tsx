import type { PublicPost } from "@/lib/content";
import { PostCard } from "@/components/blog/PostCard";

export function FeaturedSection({ posts }: { posts: PublicPost[] }) {
  if (posts.length === 0) {
    return (
      <section className="section-spacing">
        <div className="rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-bg-soft)] p-10 text-center text-[var(--color-text-muted)]">
          Editör seçimleri veritabanı bağlandığında burada listelenecek.
        </div>
      </section>
    );
  }

  const [hero, heroSecond, ...secondary] = posts;

  return (
    <section className="section-spacing">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Öne Çıkanlar</p>
          <h2 className="section-title">Haftanın editör seçimi</h2>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch">
        {/* Sol kolon: hero esnet + ikinci kart altta */}
        <div className="flex flex-col gap-6">
          <div className="min-h-[280px] flex-1">
            <PostCard featured post={hero} priority />
          </div>
          {heroSecond && <PostCard post={heroSecond} />}
        </div>

        {/* Sağ kolon: 3 kart */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          {secondary.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
