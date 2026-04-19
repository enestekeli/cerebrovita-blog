import type { PublicPost } from "@/lib/content";
import { PostCard } from "@/components/blog/PostCard";

export function RelatedPosts({ posts }: { posts: PublicPost[] }) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="section-spacing">
      <div className="mb-8">
        <p className="eyebrow">Devam Et</p>
        <h2 className="section-title">Aynı kategoriden diğer yazılar</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
