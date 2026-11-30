import { Container } from "@/components/ui";

export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <section className="section-dark border-b border-white/10">
        <Container className="animate-pulse py-10 sm:py-14 lg:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
            <div className="space-y-4">
              <div className="h-4 w-48 rounded-full bg-white/15" />
              <div className="h-12 w-4/5 rounded-2xl bg-white/20" />
              <div className="h-12 w-3/5 rounded-2xl bg-white/15" />
              <div className="h-5 w-full max-w-xl rounded-full bg-white/12" />
              <div className="flex gap-3 pt-3">
                <div className="h-12 w-40 rounded-xl bg-white/20" />
                <div className="h-12 w-36 rounded-xl bg-white/12" />
              </div>
            </div>
            <div className="aspect-[16/10] w-full rounded-2xl bg-white/10 lg:aspect-[4/3]" />
          </div>
        </Container>
      </section>

      <section className="border-b border-border bg-surface">
        <Container className="grid animate-pulse grid-cols-2 gap-4 py-6 sm:grid-cols-4">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="space-y-2">
              <div className="h-7 w-20 rounded-lg bg-muted" />
              <div className="h-4 w-28 rounded-full bg-surface-soft" />
            </div>
          ))}
        </Container>
      </section>

      <section className="section-shell">
        <Container className="animate-pulse">
          <div className="h-4 w-28 rounded-full bg-muted" />
          <div className="mt-4 h-10 w-72 rounded-2xl bg-muted" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((item) => (
              <div key={item} className="card h-80 bg-surface-soft" />
            ))}
          </div>
        </Container>
      </section>
      <span className="sr-only">جارٍ تحميل الصفحة</span>
    </div>
  );
}
