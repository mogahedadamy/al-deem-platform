import { Container } from "@/components/ui";

export default function VerifyLoading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <section className="page-hero">
        <Container className="relative z-10 animate-pulse">
          <div className="mx-auto h-7 w-28 rounded-full bg-border/70" />
          <div className="mx-auto mt-4 h-11 w-80 max-w-full rounded-2xl bg-border/70" />
          <div className="mx-auto mt-4 h-5 w-full max-w-lg rounded-full bg-border/60" />
        </Container>
      </section>
      <section className="section-shell pt-8 md:pt-12">
        <Container className="max-w-3xl animate-pulse">
          <div className="card h-20 bg-surface-soft p-3" />
          <div className="mt-4 h-5 w-3/4 rounded-full bg-muted" />
        </Container>
      </section>
      <span className="sr-only">جارٍ تحميل خدمة التحقق من الشهادات</span>
    </div>
  );
}
