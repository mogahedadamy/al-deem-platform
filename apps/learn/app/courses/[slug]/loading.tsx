export default function LearnCourseLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="app-header-ink">
        <div className="app-container animate-pulse py-9 sm:py-12">
          <div className="mb-4 h-4 w-40 rounded-full bg-white/15" />
          <div className="h-3 w-28 rounded-full bg-primary/40" />
          <div className="mt-3 h-9 w-80 max-w-full rounded-xl bg-white/20" />
          <div className="mt-3 h-4 w-full max-w-2xl rounded-full bg-white/15" />
          <div className="mt-6 flex flex-wrap gap-2.5">
            <div className="h-8 w-28 rounded-lg bg-white/15" />
            <div className="h-8 w-24 rounded-lg bg-white/15" />
          </div>
        </div>
      </header>
      <div className="app-page flex-1 animate-pulse">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-10">
          <div className="space-y-4">
            <div className="h-7 w-44 rounded-lg bg-border" />
            <div className="app-card h-44 bg-surface-soft" />
            <div className="app-card h-36 bg-surface-soft" />
          </div>
          <aside className="max-lg:order-first">
            <div className="app-card h-72 bg-surface-soft p-5 sm:p-6" />
          </aside>
        </div>
      </div>
      <span className="sr-only">جارٍ تحميل بيانات الدورة</span>
    </div>
  );
}
