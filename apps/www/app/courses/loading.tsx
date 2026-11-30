import { Container } from "@/components/ui";

export default function CoursesLoading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <section className="page-hero">
        <Container className="relative z-10 animate-pulse">
          <div className="mx-auto h-7 w-32 rounded-full bg-border/70" />
          <div className="mx-auto mt-4 h-11 w-64 max-w-full rounded-2xl bg-border/70" />
          <div className="mx-auto mt-4 h-5 w-full max-w-xl rounded-full bg-border/60" />
          <div className="mx-auto mt-7 h-16 max-w-2xl rounded-2xl border border-border bg-white" />
        </Container>
      </section>
      <section className="section-shell pt-8 md:pt-10">
        <Container className="grid animate-pulse items-start gap-6 lg:grid-cols-[15rem_minmax(0,1fr)] xl:gap-8">
          <div className="h-52 rounded-2xl border border-border bg-white p-4">
            <div className="h-5 w-28 rounded-full bg-muted" />
            <div className="mt-4 flex flex-wrap gap-2">
              <div className="h-11 w-24 rounded-full bg-muted" />
              <div className="h-11 w-28 rounded-full bg-muted" />
              <div className="h-11 w-24 rounded-full bg-muted" />
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="card h-80 bg-surface-soft" />
            ))}
          </div>
        </Container>
      </section>
      <span className="sr-only">جارٍ تحميل كتالوج الدورات</span>
    </div>
  );
}
