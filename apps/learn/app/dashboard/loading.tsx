export default function DashboardLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="app-header-band">
        <div className="app-container animate-pulse py-8 sm:py-10">
          <div className="flex items-center gap-2.5">
            <div className="h-3 w-20 rounded-full bg-border" />
            <div className="h-5 w-24 rounded-full bg-border" />
          </div>
          <div className="mt-3 h-9 w-56 max-w-full rounded-xl bg-border" />
          <div className="mt-3 h-4 w-80 max-w-full rounded-full bg-border" />
        </div>
      </header>
      <div className="app-page flex-1 animate-pulse space-y-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="app-card h-28 bg-surface-soft p-5 sm:p-6" />
          ))}
        </div>
        <div className="space-y-3">
          <div className="h-7 w-36 rounded-lg bg-border" />
          {[0, 1].map((item) => (
            <div key={item} className="app-card h-24 bg-surface-soft p-5" />
          ))}
        </div>
      </div>
      <span className="sr-only">جارٍ تحميل لوحة التحكم</span>
    </div>
  );
}
