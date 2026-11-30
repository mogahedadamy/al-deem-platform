export function AccountEntryLoading() {
  return (
    <section className="identity-page" aria-busy="true" aria-live="polite">
      <div className="identity-shell">
        <div className="identity-brand">
          <div style={{ width: "4rem", height: "4rem", borderRadius: "1rem", background: "rgb(255 255 255 / .18)" }} />
          <div style={{ flex: 1, minWidth: "9rem" }}>
            <div style={{ width: "10rem", height: "1.25rem", borderRadius: ".5rem", background: "rgb(255 255 255 / .24)" }} />
            <div style={{ width: "6.5rem", height: "1.4rem", marginTop: ".55rem", borderRadius: "999px", background: "rgb(255 255 255 / .14)" }} />
          </div>
        </div>
        <div className="identity-panel">
          <div className="identity-tabs" style={{ minHeight: "3.1rem" }} />
          <div style={{ width: "68%", height: "2.25rem", marginTop: "2rem", borderRadius: ".75rem", background: "var(--surface-soft)" }} />
          <div style={{ width: "92%", height: "1rem", marginTop: "1rem", borderRadius: "999px", background: "var(--surface-soft)" }} />
          <div style={{ width: "74%", height: "1rem", marginTop: ".6rem", borderRadius: "999px", background: "var(--surface-soft)" }} />
          <div style={{ width: "100%", height: "3rem", marginTop: "1.75rem", borderRadius: ".8rem", background: "var(--surface-soft)" }} />
        </div>
      </div>
      <span className="sr-only">جارٍ تحميل بوابة الحساب</span>
    </section>
  );
}
