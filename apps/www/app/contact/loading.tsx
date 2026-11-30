import { Container } from "@/components/ui";

export default function ContactLoading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <section className="page-hero">
        <Container className="relative z-10 animate-pulse">
          <div className="mx-auto h-7 w-32 rounded-full bg-border/70" />
          <div className="mx-auto mt-4 h-11 w-72 max-w-full rounded-2xl bg-border/70" />
          <div className="mx-auto mt-4 h-5 w-full max-w-lg rounded-full bg-border/60" />
        </Container>
      </section>
      <section className="section-shell">
        <Container className="animate-pulse max-lg:flex max-lg:flex-col">
          <div className="grid gap-4 max-lg:order-2 max-lg:mt-8 max-sm:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="card h-36 bg-surface-soft" />
            ))}
          </div>
          <div className="mt-10 grid gap-8 max-lg:order-1 max-lg:mt-0 lg:grid-cols-[.78fr_1.22fr]">
            <div className="h-80 rounded-[1.5rem] bg-secondary/15 max-lg:order-last" />
            <div className="card h-[32rem] bg-surface-soft max-lg:order-first" />
          </div>
        </Container>
      </section>
      <span className="sr-only">جارٍ تحميل صفحة التواصل</span>
    </div>
  );
}
