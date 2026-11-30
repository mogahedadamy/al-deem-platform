import { Container } from "@/components/ui";

export default function CourseDetailLoading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <section className="bg-secondary text-white">
        <Container className="animate-pulse py-10 lg:py-16">
          <div className="mb-6 h-4 w-44 rounded-full bg-white/15" />
          <div className="grid items-center gap-9 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <div className="h-6 w-24 rounded-full bg-white/15" />
              <div className="mt-5 h-11 w-4/5 rounded-2xl bg-white/20" />
              <div className="mt-5 h-5 w-full max-w-xl rounded-full bg-white/15" />
              <div className="mt-7 flex gap-4">
                <div className="h-5 w-20 rounded-full bg-white/15" />
                <div className="h-5 w-24 rounded-full bg-white/15" />
              </div>
            </div>
            <div className="aspect-[3/1] rounded-[1.75rem] bg-white/10 lg:aspect-[16/10]" />
          </div>
        </Container>
      </section>
      <section className="section-shell">
        <Container className="grid animate-pulse gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
          <aside className="card h-80 bg-surface-soft p-6 lg:col-start-2 lg:row-start-1" />
          <div className="space-y-6 lg:col-start-1 lg:row-start-1">
            <div className="h-36 rounded-2xl bg-surface-soft" />
            <div className="h-32 rounded-2xl bg-surface-soft" />
            <div className="h-56 rounded-2xl bg-surface-soft" />
          </div>
        </Container>
      </section>
      <span className="sr-only">جارٍ تحميل تفاصيل الدورة</span>
    </div>
  );
}
