export default function LearnCourseLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="border-b border-border bg-surface">
        <div className="app-container animate-pulse py-8 sm:py-10">
          <div className="mb-3 h-4 w-40 rounded-full bg-border" />
          <div className="h-3 w-24 rounded-full bg-border" />
          <div className="mt-3 h-9 w-80 max-w-full rounded-xl bg-border" />
          <div className="mt-3 h-4 w-full max-w-2xl rounded-full bg-border" />
        </div>
      </header>
      <div className="app-page flex-1 animate-pulse">
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr] lg:gap-10">
          <div className="space-y-4">
            <div className="h-7 w-44 rounded-lg bg-border" />
            <div className="app-card h-44 bg-surface-soft" />
            <div className="app-card h-36 bg-surface-soft" />
          </div>
          <aside className="max-lg:order-first">
            <div className="app-card h-64 bg-surface-soft p-5 sm:p-6" />
          </aside>
        </div>
      </div>
      <span className="sr-only">جارٍ تحميل بيانات الدورة</span>
    </div>
  );
}
