export default function ProfileLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="border-b border-border bg-surface">
        <div className="app-container animate-pulse py-8 sm:py-10">
          <div className="mb-3 h-4 w-36 rounded-full bg-border" />
          <div className="h-3 w-16 rounded-full bg-border" />
          <div className="mt-3 h-9 w-64 max-w-full rounded-xl bg-border" />
          <div className="mt-3 h-4 w-full max-w-xl rounded-full bg-border" />
        </div>
      </header>
      <div className="app-page flex-1 animate-pulse">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="app-card h-80 bg-surface-soft p-5" />
          <div className="app-card h-48 bg-surface-soft p-5" />
        </div>
      </div>
      <span className="sr-only">جارٍ تحميل الملف الشخصي</span>
    </div>
  );
}
