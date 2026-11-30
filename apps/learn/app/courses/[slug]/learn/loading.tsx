export default function LearnPlayerLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="app-header-band">
        <div className="app-container max-w-5xl animate-pulse py-7 sm:py-8">
          <div className="mb-3 h-4 w-44 rounded-full bg-border" />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <div className="h-3 w-20 rounded-full bg-border" />
              <div className="h-8 w-64 max-w-full rounded-xl bg-border" />
            </div>
            <div className="h-6 w-44 rounded-full bg-border" />
          </div>
        </div>
      </header>
      <div className="app-page max-w-5xl flex-1 animate-pulse">
        <div className="app-card mb-4 h-14 bg-surface-soft lg:hidden" />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-4">
            <div className="app-card aspect-video bg-surface-soft" />
            <div className="h-7 w-52 rounded-lg bg-border" />
            <div className="app-card h-28 bg-surface-soft" />
          </div>
          <div className="app-card hidden h-72 bg-surface-soft lg:block" />
        </div>
      </div>
      <span className="sr-only">جارٍ تحميل مشغل الدروس</span>
    </div>
  );
}
