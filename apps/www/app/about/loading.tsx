import { Container } from "@/components/ui";

export default function AboutLoading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <section className="page-hero">
        <Container className="relative z-10 animate-pulse">
          <div className="mx-auto h-7 w-24 rounded-full bg-border/70" />
          <div className="mx-auto mt-4 h-11 w-96 max-w-full rounded-2xl bg-border/70" />
          <div className="mx-auto mt-4 h-5 w-full max-w-xl rounded-full bg-border/60" />
        </Container>
      </section>
      <section className="section-shell">
        <Container className="grid animate-pulse items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="aspect-[4/3] rounded-[1.75rem] bg-surface-soft" />
          <div className="space-y-4">
            <div className="h-4 w-20 rounded-full bg-muted" />
            <div className="h-9 w-4/5 rounded-2xl bg-muted" />
            <div className="h-24 w-full rounded-2xl bg-surface-soft" />
          </div>
        </Container>
      </section>
      <span className="sr-only">جارٍ تحميل صفحة التعريف بالمركز</span>
    </div>
  );
}
