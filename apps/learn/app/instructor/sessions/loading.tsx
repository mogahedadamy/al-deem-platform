export default function InstructorSessionsLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="app-header-band">
        <div className="app-container animate-pulse py-8 sm:py-10">
          <div className="mb-3 h-4 w-40 rounded-full bg-border" />
          <div className="h-3 w-20 rounded-full bg-border" />
          <div className="mt-3 h-9 w-64 max-w-full rounded-xl bg-border" />
          <div className="mt-3 h-4 w-full max-w-xl rounded-full bg-border" />
        </div>
      </header>
      <div className="app-page flex-1 animate-pulse">
        <div className="grid gap-4 lg:grid-cols-2">
          {[0, 1].map((item) => (
            <div key={item} className="app-card h-40 bg-surface-soft p-5" />
          ))}
        </div>
      </div>
      <span className="sr-only">جارٍ تحميل الحصص المباشرة</span>
    </div>
  );
}
