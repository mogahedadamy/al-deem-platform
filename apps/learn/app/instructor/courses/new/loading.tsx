export default function NewCourseLoading() {
  return (
    <div className="mx-auto w-full max-w-3xl flex-1 animate-pulse px-5 py-10 md:px-6" aria-busy="true" aria-live="polite">
      <div className="mb-4 h-4 w-36 rounded-full bg-border" />
      <div className="h-4 w-24 rounded-full bg-border" />
      <div className="mt-3 h-9 w-64 rounded-xl bg-border" />
      <div className="mt-6 grid gap-2 sm:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-11 rounded-xl bg-surface-soft" />
        ))}
      </div>
      <div className="app-card mt-6 h-96 bg-surface-soft p-6" />
      <span className="sr-only">جارٍ تحميل نموذج إنشاء الدورة</span>
    </div>
  );
}
