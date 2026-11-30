import { Container } from "@/components/ui";

export default function EditorialLoading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <section className="page-hero">
        <Container className="relative z-10 animate-pulse">
          <div className="mx-auto h-7 w-24 rounded-full bg-border/70" />
          <div className="mx-auto mt-4 h-11 w-72 max-w-full rounded-2xl bg-border/70" />
          <div className="mx-auto mt-4 h-5 w-full max-w-lg rounded-full bg-border/60" />
        </Container>
      </section>
      <section className="section-shell pt-10">
        <Container className="max-w-3xl animate-pulse">
          <div className="card h-96 bg-surface-soft p-6 md:p-10" />
        </Container>
      </section>
      <span className="sr-only">جارٍ تحميل الصفحة</span>
    </div>
  );
}
