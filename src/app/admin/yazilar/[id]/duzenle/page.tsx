import { prismaAdmin } from "@/lib/prisma";
import { Container } from "@/components/layout/Container";
import { PostForm } from "@/components/admin/posts/PostForm";
import { notFound } from "next/navigation";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: rawId } = await params;
  const id = Number(rawId);
  
  if (isNaN(id)) {
    notFound();
  }

  const [post, categories] = await Promise.all([
    prismaAdmin.post.findUnique({
      where: { id },
    }),
    prismaAdmin.category.findMany({
      orderBy: { name: "asc" },
    }),
  ]);

  if (!post) {
    notFound();
  }

  return (
    <Container className="py-10">
      <div className="mb-10">
        <h1 className="font-display text-3xl font-bold text-[var(--color-text)]">Yazıyı Düzenle</h1>
        <p className="mt-2 text-[var(--color-text-muted)]">
          &quot;{post.title}&quot; yazısını güncelliyorsunuz.
        </p>
      </div>

      <PostForm 
        initialData={JSON.parse(JSON.stringify(post))} 
        categories={categories} 
      />
    </Container>
  );
}
