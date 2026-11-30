export default function NewCourseLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="app-header-band">
        <div className="app-container max-w-3xl animate-pulse py-8">
          <div className="mb-3 h-4 w-36 rounded-full bg-border" />
          <div className="h-3 w-24 rounded-full bg-border" />
          <div className="mt-3 h-9 w-64 max-w-full rounded-xl bg-border" />
          <div className="mt-3 h-4 w-full max-w-lg rounded-full bg-border" />
        </div>
      </header>
      <div className="app-page max-w-3xl flex-1 animate-pulse">
        <div className="grid gap-2.5 sm:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="h-11 rounded-xl bg-surface-soft" />
          ))}
        </div>
        <div className="app-card mt-6 h-96 bg-surface-soft p-6" />
      </div>
      <span className="sr-only">جارٍ تحميل نموذج إنشاء الدورة</span>
    </div>
  );
}
