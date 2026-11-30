export default function QuizLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="border-b border-border bg-surface">
        <div className="app-container max-w-3xl animate-pulse py-8">
          <div className="mb-3 h-4 w-44 rounded-full bg-border" />
          <div className="h-3 w-20 rounded-full bg-border" />
          <div className="mt-3 h-9 w-72 max-w-full rounded-xl bg-border" />
          <div className="mt-3 h-4 w-full max-w-md rounded-full bg-border" />
        </div>
      </header>
      <div className="app-page max-w-3xl flex-1 animate-pulse space-y-4">
        {[0, 1].map((item) => (
          <div key={item} className="app-card h-44 bg-surface-soft p-5" />
        ))}
      </div>
      <span className="sr-only">جارٍ تحميل الاختبار النهائي</span>
    </div>
  );
}
