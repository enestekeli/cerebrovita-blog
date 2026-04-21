export default function BlogLoading() {
  return (
    <div className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Başlık skeleton */}
        <div className="mb-10 space-y-3">
          <div className="h-4 w-24 animate-pulse rounded-full bg-[var(--color-border)]" />
          <div className="h-9 w-64 animate-pulse rounded-xl bg-[var(--color-border)]" />
        </div>

        {/* Kart grid skeleton */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-[1.5rem] border border-[var(--color-border)] bg-white"
            >
              <div className="aspect-[16/10] animate-pulse bg-[var(--color-border)]" />
              <div className="space-y-3 p-6">
                <div className="h-3 w-16 animate-pulse rounded-full bg-[var(--color-border)]" />
                <div className="space-y-2">
                  <div className="h-5 w-full animate-pulse rounded-lg bg-[var(--color-border)]" />
                  <div className="h-5 w-3/4 animate-pulse rounded-lg bg-[var(--color-border)]" />
                </div>
                <div className="h-3 w-32 animate-pulse rounded-full bg-[var(--color-border)]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
