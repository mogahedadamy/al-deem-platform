export default function UsersLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="app-header-band">
        <div className="app-container animate-pulse py-7 sm:py-8">
          <div className="mb-3 h-4 w-32 rounded-full bg-surface-soft" />
          <div className="h-3 w-20 rounded-full bg-border/60" />
          <div className="mt-3 h-9 w-52 rounded-xl bg-border/60" />
          <div className="mt-3 h-4 w-full max-w-lg rounded-full bg-surface-soft" />
          <div className="mt-5 h-11 w-44 rounded-xl bg-border/60" />
        </div>
      </header>
      <div className="app-page flex-1 animate-pulse">
        <div className="space-y-3 lg:hidden">
          {[0, 1, 2].map((item) => (
            <div key={item} className="app-card h-36 bg-surface p-4">
              <div className="h-4 w-36 rounded-full bg-border/60" />
              <div className="mt-2 h-3 w-48 rounded-full bg-surface-soft" />
              <div className="mt-5 flex gap-2">
                <div className="h-9 w-20 rounded-xl bg-surface-soft" />
                <div className="h-9 w-24 rounded-xl bg-surface-soft" />
              </div>
            </div>
          ))}
        </div>
        <div className="app-card hidden h-72 bg-surface p-5 lg:block">
          <div className="h-9 w-full rounded-lg bg-surface-soft" />
          <div className="mt-4 space-y-3">
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className="h-10 w-full rounded-lg bg-border/40" />
            ))}
          </div>
        </div>
      </div>
      <span className="sr-only">جارٍ تحميل المستخدمين</span>
    </div>
  );
}
