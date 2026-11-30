import Image from "next/image";
import { Container, SectionHeading } from "@/components/ui";
import { TEAM } from "@/lib/site-content";

export function ExpertsSection() {
  return (
    <section className="section-shell section-soft scroll-mt-24" id="experts">
      <Container>
        <SectionHeading
          align="start"
          eyebrow="فريق الخبراء"
          title="خبرات أكاديمية ومهنية تقود التعلّم"
          description="نخبة من المدربين المتخصصين في الإدارة والهندسة والتطوير المهني."
        />

        <div className="grid gap-5 max-md:gap-3 md:grid-cols-3">
          {TEAM.map((member) => (
            <article
              key={member.name}
              className="card overflow-hidden max-md:flex max-md:items-center max-md:gap-4 max-md:p-4"
            >
              <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-secondary-light/60 max-md:aspect-square max-md:h-20 max-md:w-20 max-md:rounded-xl">
                <Image
                  src={member.image}
                  alt={`المدرب ${member.name}`}
                  fill
                  sizes="(max-width: 768px) 80px, 33vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="min-w-0 md:p-6">
                <span className="block text-xs font-extrabold text-primary-dark tabular-nums">
                  {member.experience}
                </span>
                <h3 className="mt-1.5 text-lg font-black text-secondary md:text-xl">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-bold text-foreground">
                  {member.role}
                </p>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                  {member.specialty}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
