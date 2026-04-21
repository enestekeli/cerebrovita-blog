export default function CategoryLoading() {
  return (
    <div className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 space-y-3">
          <div className="h-4 w-20 animate-pulse rounded-full bg-[var(--color-border)]" />
          <div className="h-9 w-56 animate-pulse rounded-xl bg-[var(--color-border)]" />
          <div className="h-4 w-96 animate-pulse rounded-lg bg-[var(--color-border)]" />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-[1.5rem] border border-[var(--color-border)] bg-white"
            >
              <div className="aspect-[16/10] animate-pulse bg-[var(--color-border)]" />
              <div className="space-y-3 p-6">
                <div className="h-5 w-full animate-pulse rounded-lg bg-[var(--color-border)]" />
                <div className="h-5 w-3/4 animate-pulse rounded-lg bg-[var(--color-border)]" />
                <div className="h-3 w-28 animate-pulse rounded-full bg-[var(--color-border)]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
