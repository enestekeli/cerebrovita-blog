import { prismaAdmin } from "@/lib/prisma";
import { Container } from "@/components/layout/Container";
import { PostForm } from "@/components/admin/posts/PostForm";

export default async function NewPostPage() {
  const categories = await prismaAdmin.category.findMany({
    orderBy: { name: "asc" },
  });

  return (
    <Container className="py-10">
      <div className="mb-10">
        <h1 className="font-display text-3xl font-bold text-[var(--color-text)]">Yeni Yazı Ekle</h1>
        <p className="mt-2 text-[var(--color-text-muted)]">
          Harika bir içerik oluşturun. TipTap editörü ile zengin metinler ekleyebilirsiniz.
        </p>
      </div>

      <PostForm categories={categories} />
    </Container>
  );
}
