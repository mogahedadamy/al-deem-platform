export default function EditCourseLoading() {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 animate-pulse px-5 py-10 md:px-6" aria-busy="true" aria-live="polite">
      <div className="mb-4 h-4 w-36 rounded-full bg-border" />
      <div className="h-4 w-32 rounded-full bg-border" />
      <div className="mt-3 h-9 w-80 max-w-full rounded-xl bg-border" />
      <div className="mt-8 h-14 rounded-2xl border border-border bg-surface-soft" />
      <div className="mt-8 h-96 rounded-2xl border border-border bg-surface-soft" />
      <div className="mt-8 h-72 rounded-2xl border border-border bg-surface-soft" />
      <span className="sr-only">جارٍ تحميل محرر الدورة</span>
    </div>
  );
}
