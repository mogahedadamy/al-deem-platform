export default function LearnPlayerLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="border-b border-border bg-surface">
        <div className="app-container max-w-5xl animate-pulse py-8">
          <div className="mb-3 h-4 w-44 rounded-full bg-border" />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="h-8 w-64 max-w-full rounded-xl bg-border" />
            <div className="h-3 w-36 rounded-full bg-border" />
          </div>
        </div>
      </header>
      <div className="app-page max-w-5xl flex-1 animate-pulse">
        <div className="mb-4 h-14 rounded-xl border border-border bg-surface-soft lg:hidden" />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-4">
            <div className="aspect-video rounded-xl border border-border bg-surface-soft" />
            <div className="h-7 w-52 rounded-lg bg-border" />
            <div className="h-28 rounded-xl bg-surface-soft" />
          </div>
          <div className="hidden h-72 rounded-xl border border-border bg-surface-soft lg:block" />
        </div>
      </div>
      <span className="sr-only">جارٍ تحميل مشغل الدروس</span>
    </div>
  );
}
