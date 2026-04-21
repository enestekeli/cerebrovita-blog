export default function BlogPostLoading() {
  return (
    <div className="py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        {/* Breadcrumb */}
        <div className="mb-6 flex gap-2">
          {[40, 32, 48, 80].map((w, i) => (
            <div key={i} className={`h-3 w-${w} animate-pulse rounded-full bg-[var(--color-border)]`} />
          ))}
        </div>

        {/* Kategori badge */}
        <div className="h-6 w-24 animate-pulse rounded-full bg-[var(--color-border)]" />

        {/* Başlık */}
        <div className="mt-5 space-y-3">
          <div className="h-10 w-full animate-pulse rounded-xl bg-[var(--color-border)]" />
          <div className="h-10 w-4/5 animate-pulse rounded-xl bg-[var(--color-border)]" />
        </div>

        {/* Özet */}
        <div className="mt-4 space-y-2">
          <div className="h-5 w-full animate-pulse rounded-lg bg-[var(--color-border)]" />
          <div className="h-5 w-2/3 animate-pulse rounded-lg bg-[var(--color-border)]" />
        </div>

        {/* Meta bar */}
        <div className="my-8 flex items-center gap-4 border-y border-[var(--color-border)] py-5">
          <div className="h-9 w-9 animate-pulse rounded-full bg-[var(--color-border)]" />
          <div className="h-4 w-32 animate-pulse rounded-lg bg-[var(--color-border)]" />
          <div className="h-4 w-24 animate-pulse rounded-lg bg-[var(--color-border)]" />
        </div>

        {/* İçerik */}
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-4 animate-pulse rounded-lg bg-[var(--color-border)]"
              style={{ width: `${70 + Math.random() * 30}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
