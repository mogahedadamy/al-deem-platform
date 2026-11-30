export default function EditCourseLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="app-header-band">
        <div className="app-container max-w-5xl animate-pulse py-8">
          <div className="mb-3 h-4 w-36 rounded-full bg-border" />
          <div className="flex items-center gap-2.5">
            <div className="h-3 w-32 rounded-full bg-border" />
            <div className="h-5 w-20 rounded-full bg-border" />
          </div>
          <div className="mt-3 h-9 w-80 max-w-full rounded-xl bg-border" />
        </div>
      </header>
      <div className="app-page max-w-5xl flex-1 animate-pulse space-y-8">
        <div className="app-card h-16 bg-surface-soft" />
        <div className="app-card h-96 bg-surface-soft" />
        <div className="app-card h-72 bg-surface-soft" />
      </div>
      <span className="sr-only">جارٍ تحميل محرر الدورة</span>
    </div>
  );
}
