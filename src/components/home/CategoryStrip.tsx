import { ArrowRight } from "lucide-react";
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

  return (
    <section className="section-spacing">
      {/* Section header */}
      <div className="mb-7 flex items-center gap-3 border-b border-[var(--color-border)] pb-4">
        <span className="h-5 w-1 rounded-full bg-[var(--color-accent)]" />
        <h2 className="font-display text-xl font-bold tracking-tight text-[var(--color-primary)]">
          Konular
        </h2>
      </div>

      {/* Full-width colored bands */}
      <div className="overflow-hidden rounded-2xl shadow-[0_8px_32px_rgba(15,23,42,0.10)]">
        {categories.map((category, index) => (
          <Link
            key={category.id}
            className="group flex items-center justify-between px-7 py-5 transition-all duration-300 hover:pl-9 sm:px-10 sm:py-6 sm:hover:pl-12"
            href={`/kategori/${category.slug}`}
            style={{
              backgroundColor: category.color,
              borderBottom:
                index < categories.length - 1
                  ? "1px solid rgba(255,255,255,0.15)"
                  : undefined,
            }}
          >
            <div className="flex items-center gap-5 sm:gap-7">
              {/* Editorial number */}
              <span
                className="font-display hidden text-5xl font-black leading-none text-white/15 sm:block"
                aria-hidden
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-lg font-black text-white sm:text-xl">
                  {category.name}
                </h3>
                {category.description && (
                  <p className="mt-0.5 line-clamp-1 text-sm text-white/70">
                    {category.description}
                  </p>
                )}
              </div>
            </div>

            {/* CTA pill */}
            <div className="flex shrink-0 items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-white/25">
              <span className="hidden sm:inline">Keşfet</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
