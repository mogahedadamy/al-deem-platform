import { Container, SectionHeading } from "@/components/ui";
import { JOURNEY } from "@/lib/site-content";

export function JourneySection() {
  return (
    <section className="section-shell bg-background">
      <Container>
        <SectionHeading
          align="start"
          eyebrow="كيف تبدأ؟"
          title="رحلة واضحة بلا تعقيد"
          description="أربع خطوات تربط قرارك بالتعلم والإنجاز في تجربة رقمية واحدة."
        />

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {JOURNEY.map((item) => (
            <li
              key={item.step}
              className="border-t border-border pt-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-primary/35 bg-primary-light/40 px-2.5 text-xs font-black text-primary-dark tabular-nums">
                  {item.step}
                </span>
                <item.icon
                  className="h-5 w-5 text-secondary"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-5 text-lg font-black text-secondary">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
