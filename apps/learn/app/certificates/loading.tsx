export default function CertificatesLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="border-b border-border bg-surface">
        <div className="app-container animate-pulse py-8">
          <div className="mb-3 h-4 w-32 rounded-full bg-border" />
          <div className="h-3 w-16 rounded-full bg-border" />
          <div className="mt-3 h-9 w-40 rounded-xl bg-border" />
          <div className="mt-3 h-4 w-full max-w-xl rounded-full bg-border" />
        </div>
      </header>
      <div className="app-page flex-1 animate-pulse">
        <div className="grid gap-6 md:grid-cols-2">
          {[0, 1].map((item) => (
            <div key={item} className="app-card h-64 bg-surface-soft" />
          ))}
        </div>
      </div>
      <span className="sr-only">جارٍ تحميل الشهادات</span>
    </div>
  );
}
