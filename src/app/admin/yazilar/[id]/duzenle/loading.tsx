export default function EditPostLoading() {
  return (
    <div className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 space-y-2">
          <div className="h-8 w-40 animate-pulse rounded-xl bg-[var(--color-border)]" />
          <div className="h-4 w-96 animate-pulse rounded-lg bg-[var(--color-border)]" />
        </div>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="h-14 w-full animate-pulse rounded-2xl bg-[var(--color-border)]" />
            <div className="h-80 w-full animate-pulse rounded-2xl bg-[var(--color-border)]" />
          </div>
          <div className="space-y-6">
            <div className="h-48 w-full animate-pulse rounded-[32px] bg-[var(--color-border)]" />
            <div className="h-64 w-full animate-pulse rounded-[32px] bg-[var(--color-border)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
