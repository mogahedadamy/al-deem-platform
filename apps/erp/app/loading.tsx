export default function Loading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="app-header-band">
        <div className="app-container animate-pulse py-7 sm:py-8">
          <div className="h-3 w-24 rounded-full bg-border/60" />
          <div className="mt-3 h-9 w-2/5 max-w-sm rounded-xl bg-border/60" />
          <div className="mt-3 h-4 w-full max-w-xl rounded-full bg-surface-soft" />
        </div>
      </header>
      <div className="app-page flex-1 animate-pulse">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className="app-card h-32 bg-surface p-5"
            >
              <div className="h-4 w-24 rounded-full bg-border/60" />
              <div className="mt-4 h-7 w-16 rounded-lg bg-surface-soft" />
              <div className="mt-3 h-3 w-3/4 rounded-full bg-surface-soft" />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">جارٍ تحميل البيانات</span>
    </div>
  );
}
