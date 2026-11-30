export default function UsersLoading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-live="polite">
      <header className="border-b border-border bg-surface">
        <div className="app-container animate-pulse py-8">
          <div className="mb-3 h-4 w-32 rounded-full bg-border" />
          <div className="h-3 w-20 rounded-full bg-border" />
          <div className="mt-3 h-9 w-52 rounded-xl bg-border" />
          <div className="mt-3 h-4 w-full max-w-lg rounded-full bg-border" />
          <div className="mt-5 h-11 w-44 rounded-xl bg-border" />
        </div>
      </header>
      <div className="app-page flex-1 animate-pulse">
        <div className="space-y-3 lg:hidden">
          {[0, 1, 2].map((item) => (
            <div key={item} className="app-card h-36 bg-surface-soft p-4" />
          ))}
        </div>
        <div className="app-card hidden h-72 bg-surface-soft lg:block" />
      </div>
      <span className="sr-only">جارٍ تحميل المستخدمين</span>
    </div>
  );
}
