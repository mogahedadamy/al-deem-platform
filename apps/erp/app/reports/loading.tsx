export default function ReportsLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="app-header-band">
        <div className="app-container animate-pulse py-7 sm:py-8">
          <div className="mb-3 h-4 w-28 rounded-full bg-surface-soft" />
          <div className="h-3 w-24 rounded-full bg-border/60" />
          <div className="mt-3 h-9 w-36 rounded-xl bg-border/60" />
          <div className="mt-3 h-4 w-full max-w-md rounded-full bg-surface-soft" />
        </div>
      </header>
      <div className="app-page flex-1 animate-pulse">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((item) => (
            <div key={item} className="app-card h-32 bg-surface p-4 sm:p-5">
              <div className="h-3.5 w-24 rounded-full bg-border/60" />
              <div className="mt-4 h-7 w-20 rounded-lg bg-surface-soft" />
              <div className="mt-3 h-3 w-3/4 rounded-full bg-surface-soft" />
            </div>
          ))}
        </div>
        <div className="app-card mt-8 h-52 bg-surface p-5 sm:p-6">
          <div className="h-5 w-48 rounded-lg bg-border/60" />
          <div className="mt-4 space-y-3">
            {[0, 1, 2].map((row) => (
              <div key={row} className="h-9 w-full rounded-lg bg-surface-soft" />
            ))}
          </div>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <div className="app-card h-36 bg-surface p-5 sm:p-6">
            <div className="h-5 w-32 rounded-lg bg-border/60" />
            <div className="mt-4 h-4 w-full rounded-full bg-surface-soft" />
            <div className="mt-3 h-4 w-4/5 rounded-full bg-surface-soft" />
          </div>
          <div className="app-card h-36 bg-surface p-5 sm:p-6">
            <div className="h-5 w-28 rounded-lg bg-border/60" />
            <div className="mt-4 h-4 w-full rounded-full bg-surface-soft" />
            <div className="mt-3 h-4 w-4/5 rounded-full bg-surface-soft" />
          </div>
        </div>
      </div>
      <span className="sr-only">جارٍ تحميل التقارير</span>
    </div>
  );
}
