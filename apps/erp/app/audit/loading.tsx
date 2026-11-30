export default function AuditLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="border-b border-border bg-surface">
        <div className="app-container animate-pulse py-8">
          <div className="mb-3 h-4 w-32 rounded-full bg-border" />
          <div className="h-3 w-24 rounded-full bg-border" />
          <div className="mt-3 h-9 w-64 max-w-full rounded-xl bg-border" />
          <div className="mt-3 h-4 w-full max-w-xl rounded-full bg-border" />
        </div>
      </header>
      <div className="app-page flex-1 animate-pulse">
        <div className="space-y-3 lg:hidden">
          {[0, 1, 2].map((item) => (
            <div key={item} className="app-card h-28 bg-surface-soft p-4" />
          ))}
        </div>
        <div className="app-card hidden h-64 bg-surface-soft lg:block" />
      </div>
      <span className="sr-only">جارٍ تحميل سجل التدقيق</span>
    </div>
  );
}
