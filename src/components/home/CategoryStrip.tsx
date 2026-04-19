import Link from "next/link";

export function CategoryStrip({
  categories,
}: {
  categories: {
    id: number;
    name: string;
    slug: string;
    color: string;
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
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Kategori Şeridi</p>
          <h2 className="section-title">Konular arasında hızlı geçiş</h2>
        </div>
        <Link
          className="hidden text-sm font-medium text-[var(--color-accent-darker)] md:inline-flex"
          href="/blog"
        >
          Tüm yazılar
        </Link>
      </div>

      <div className={gridClass}>
        {categories.map((category) => (
          <Link
            key={category.id}
            className="group relative overflow-hidden rounded-2xl border border-white/60 bg-white/60 p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)]"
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
              Kategori yazılarını ve editör seçimlerini inceleyin.
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
