import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import { PILLARS } from "@/lib/site-content";

export function AboutStorySection() {
  return (
    <section className="section-shell section-soft">
      <Container className="grid items-center gap-10 max-lg:gap-8 lg:grid-cols-[.95fr_1.05fr] lg:gap-14">
        <div className="editorial-frame relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src="/brand/training-activity.png"
            alt="جانب من أنشطة وورش عمل مركز العميد التدريبية"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="origin-bottom scale-[1.28] object-cover object-bottom"
          />
        </div>

        <div className="min-w-0">
          <SectionHeading
            align="start"
            eyebrow="عن المركز"
            title="نبني المهارة، لا نكتفي بتقديم المعلومة"
            description="مؤسسة تدريبية سودانية تقدم برامج في التطوير الإداري والقيادي والمهني، بمنهج يربط المعرفة بالتطبيق ويمنح المتدرب مساراً واضحاً للتقدم."
          />

          <ul className="divide-y divide-border border-y border-border">
            {PILLARS.map((pillar) => (
              <li key={pillar.title} className="flex items-start gap-4 py-5">
                <pillar.icon
                  className="mt-1 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <h3 className="text-base font-black text-secondary">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-7 text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <ButtonLink href="/about" variant="ghost" className="mt-7">
            اكتشف قصة المركز
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
