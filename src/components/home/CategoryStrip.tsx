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

  const [first, ...rest] = categories;

  return (
    <section className="section-spacing">
      <div className="mb-6 flex items-center gap-3 border-b border-[var(--color-border)] pb-4">
        <span className="h-5 w-1 rounded-full bg-[var(--color-accent)]" />
        <h2 className="font-display text-xl font-bold tracking-tight text-[var(--color-primary)]">
          Konular
        </h2>
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        {/* ── Hero category (spans 2 rows on desktop) ── */}
        <Link
          className="group relative overflow-hidden rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.18)] lg:row-span-2"
          href={`/kategori/${first.slug}`}
          style={{ backgroundColor: first.color }}
        >
          {/* Dot texture */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />
          {/* Watermark */}
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-6 -right-4 font-display text-[160px] font-black leading-none text-white/[0.08] select-none"
          >
            01
          </span>

          {/* Arrow */}
          <div className="flex justify-end">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 transition-colors group-hover:bg-white/35">
              <ArrowRight className="h-4 w-4 text-white transition-transform group-hover:translate-x-0.5" />
            </div>
          </div>

          {/* Text */}
          <div className="relative mt-16 lg:mt-24">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
              01 — Konu
            </p>
            <h3 className="font-display mt-3 text-3xl font-black leading-tight text-white md:text-4xl">
              {first.name}
            </h3>
            {first.description && (
              <p className="mt-3 text-sm leading-7 text-white/75">
                {first.description}
              </p>
            )}
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white/80 transition group-hover:text-white">
              Keşfet
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>

        {/* ── Rest of categories ── */}
        {rest.map((category, i) => (
          <Link
            key={category.id}
            className="group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.15)]"
            href={`/kategori/${category.slug}`}
            style={{ backgroundColor: category.color }}
          >
            {/* Dot texture */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(255,255,255,0.10) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            />
            {/* Watermark */}
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-4 -right-2 font-display text-[90px] font-black leading-none text-white/[0.08] select-none"
            >
              {String(i + 2).padStart(2, "0")}
            </span>

            {/* Arrow */}
            <div className="flex justify-end">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-colors group-hover:bg-white/35">
                <ArrowRight className="h-3.5 w-3.5 text-white transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>

            {/* Text */}
            <div className="relative mt-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">
                {String(i + 2).padStart(2, "0")} — Konu
              </p>
              <h3 className="font-display mt-2 text-xl font-black leading-tight text-white md:text-2xl">
                {category.name}
              </h3>
              {category.description && (
                <p className="mt-2 line-clamp-2 text-xs leading-6 text-white/70">
                  {category.description}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
