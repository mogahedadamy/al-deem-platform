export default function AuditLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="app-header-band">
        <div className="app-container animate-pulse py-7 sm:py-8">
          <div className="mb-3 h-4 w-32 rounded-full bg-surface-soft" />
          <div className="h-3 w-24 rounded-full bg-border/60" />
          <div className="mt-3 h-9 w-64 max-w-full rounded-xl bg-border/60" />
          <div className="mt-3 h-4 w-full max-w-xl rounded-full bg-surface-soft" />
        </div>
      </header>
      <div className="app-page flex-1 animate-pulse">
        <div className="space-y-3 lg:hidden">
          {[0, 1, 2].map((item) => (
            <div key={item} className="app-card h-28 bg-surface p-4">
              <div className="flex justify-between">
                <div className="h-5 w-24 rounded-full bg-border/60" />
                <div className="h-4 w-28 rounded-full bg-surface-soft" />
              </div>
              <div className="mt-3 h-4 w-36 rounded-full bg-border/60" />
              <div className="mt-2 h-3 w-48 rounded-full bg-surface-soft" />
            </div>
          ))}
        </div>
        <div className="app-card hidden h-64 bg-surface p-5 lg:block">
          <div className="h-9 w-full rounded-lg bg-surface-soft" />
          <div className="mt-4 space-y-3">
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className="h-9 w-full rounded-lg bg-border/40" />
            ))}
          </div>
        </div>
      </div>
      <span className="sr-only">جارٍ تحميل سجل التدقيق</span>
    </div>
  );
}
