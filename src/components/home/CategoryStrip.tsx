import Link from "next/link";

export function CategoryStrip({
  categories,
}: {
  categories: {
    id: number;
    name: string;
    slug: string;
    color: string;
    description?: string | null;
  }[];
}) {
  if (categories.length === 0) return null;

  const gridClass =
    categories.length === 1
      ? "grid gap-4 max-w-xs"
      : categories.length === 2
        ? "grid gap-4 sm:grid-cols-2"
        : categories.length === 3
          ? "grid gap-4 sm:grid-cols-3"
          : categories.length === 4
            ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
            : "grid gap-4 sm:grid-cols-2 xl:grid-cols-5";

  return (
    <section className="section-spacing">
      <div className="mb-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end">
        <div>
          <p className="eyebrow">Kategori Akışı</p>
          <h2 className="section-title">Konular arasında bilinçli geçiş</h2>
        </div>
        <div className="flex items-end justify-between gap-4">
          <p className="hidden text-sm leading-8 text-[var(--color-text-muted)] md:block">
            Her kategori, tekil bir etiket değil; birlikte okunması tasarlanan bir içerik kümesi.
            Bu alan hızlı gezinme yerine bağlam kurmayı hedefliyor.
          </p>
          <Link
            className="inline-flex text-sm font-medium text-[var(--color-accent-darker)]"
            href="/blog"
          >
            Tüm yazılar
          </Link>
        </div>
      </div>

      <div className={gridClass}>
        {categories.map((category) => (
          <Link
            key={category.id}
            className="group relative overflow-hidden rounded-[1.75rem] border border-white/60 bg-white/75 p-6 shadow-[0_8px_28px_rgba(15,23,42,0.05)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.08)]"
            href={`/kategori/${category.slug}`}
          >
            <div
              className="absolute inset-x-0 top-0 h-1 w-full opacity-50 transition-opacity duration-300 group-hover:opacity-100"
              style={{ backgroundColor: category.color }}
            />
            <div
              className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-3xl transition-opacity duration-300 group-hover:opacity-40"
              style={{ backgroundColor: category.color }}
            />

            <div
              className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold transition-transform duration-300 group-hover:scale-110"
              style={{
                backgroundColor: `${category.color}25`,
                color: category.color,
              }}
            >
              {category.name.slice(0, 1).toUpperCase()}
            </div>
            <h3 className="font-display text-lg font-bold leading-snug">{category.name}</h3>
            <p className="mt-2 text-sm leading-7 text-[var(--color-text-muted)]">
              {category.description ?? "Bu konu başlığındaki yazıları ve editör seçimlerini inceleyin."}
            </p>
            <span className="mt-5 inline-flex text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent-darker)]">
              Kategoriye git
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
