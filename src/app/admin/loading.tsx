export default function AdminLoading() {
  return (
    <div className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Başlık */}
        <div className="mb-8 space-y-2">
          <div className="h-8 w-48 animate-pulse rounded-xl bg-[var(--color-border)]" />
          <div className="h-4 w-64 animate-pulse rounded-lg bg-[var(--color-border)]" />
        </div>

        {/* Tablo skeleton */}
        <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white">
          <div className="border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] px-6 py-3">
            <div className="flex gap-8">
              {[120, 80, 60, 80, 60].map((w, i) => (
                <div key={i} className={`h-3 w-${w} animate-pulse rounded-full bg-[var(--color-border)]`} />
              ))}
            </div>
          </div>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-8 border-b border-[var(--color-border)] px-6 py-4 last:border-0">
              <div className="h-4 w-48 animate-pulse rounded-lg bg-[var(--color-border)]" />
              <div className="h-4 w-24 animate-pulse rounded-lg bg-[var(--color-border)]" />
              <div className="h-6 w-16 animate-pulse rounded-full bg-[var(--color-border)]" />
              <div className="h-4 w-20 animate-pulse rounded-lg bg-[var(--color-border)]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
