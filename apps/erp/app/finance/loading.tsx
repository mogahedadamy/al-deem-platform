export default function QueueLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="app-header-band">
        <div className="app-container animate-pulse py-7 sm:py-8">
          <div className="mb-3 h-4 w-32 rounded-full bg-surface-soft" />
          <div className="h-3 w-20 rounded-full bg-border/60" />
          <div className="mt-3 h-9 w-64 max-w-full rounded-xl bg-border/60" />
          <div className="mt-3 h-4 w-full max-w-xl rounded-full bg-surface-soft" />
        </div>
      </header>
      <div className="app-page flex-1 animate-pulse space-y-4">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="app-card flex flex-col gap-4 bg-surface p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="space-y-3">
              <div className="h-5 w-44 rounded-lg bg-border/60" />
              <div className="h-3.5 w-64 max-w-full rounded-full bg-surface-soft" />
              <div className="h-9 w-32 rounded-xl bg-surface-soft" />
            </div>
            <div className="flex gap-2">
              <div className="h-11 w-32 rounded-xl bg-border/60" />
              <div className="h-11 w-20 rounded-xl bg-surface-soft" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">جارٍ تحميل قائمة المهام الإدارية</span>
    </div>
  );
}
