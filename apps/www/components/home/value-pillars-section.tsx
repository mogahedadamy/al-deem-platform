import { Container, SectionHeading } from "@/components/ui";
import { VALUE_PROPS } from "@/lib/site-content";

export function ValuePillarsSection() {
  return (
    <section className="section-shell bg-background">
      <Container>
        <SectionHeading
          align="start"
          eyebrow="لماذا مركز العميد؟"
          title="تجربة تدريبية موثوقة من التسجيل إلى الإنجاز"
          description="صممنا التجربة حول ما يحتاجه المتدرب فعلاً: محتوى واضح، متابعة سهلة، وإثبات إنجاز موثوق."
        />

        <div className="grid gap-8 md:grid-cols-3 lg:gap-10">
          {VALUE_PROPS.map((item, index) => (
            <article
              key={item.title}
              className="border-t-2 border-border pt-6"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-extrabold tracking-wider text-primary tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <item.icon
                  className="h-5 w-5 text-secondary"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-5 text-xl font-black leading-snug text-secondary">
                {item.title}
              </h3>
              <p className="mt-3 text-[15px] leading-8 text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
