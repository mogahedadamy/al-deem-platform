export default function ReportsLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="border-b border-border bg-surface">
        <div className="app-container animate-pulse py-8">
          <div className="mb-3 h-4 w-28 rounded-full bg-border" />
          <div className="h-3 w-24 rounded-full bg-border" />
          <div className="mt-3 h-9 w-36 rounded-xl bg-border" />
          <div className="mt-3 h-4 w-full max-w-md rounded-full bg-border" />
        </div>
      </header>
      <div className="app-page flex-1 animate-pulse">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((item) => (
            <div key={item} className="app-card h-28 bg-surface-soft p-5" />
          ))}
        </div>
        <div className="app-card mt-8 h-52 bg-surface-soft p-5 sm:p-6" />
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <div className="app-card h-36 bg-surface-soft p-5" />
          <div className="app-card h-36 bg-surface-soft p-5" />
        </div>
      </div>
      <span className="sr-only">جارٍ تحميل التقارير</span>
    </div>
  );
}
