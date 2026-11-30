import type { ReactNode } from "react";
import { ArrowUpLeft, Check } from "lucide-react";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import { TRAINING_AREAS, TRAINING_PROGRAMS } from "@/lib/site-content";

const ACRONYM_PATTERN = /\b(TOT|PMP|ISO|SPSS)\b/g;

function renderProgramName(program: string): ReactNode {
  const parts = program.split(ACRONYM_PATTERN);
  if (parts.length === 1) return program;

  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <span key={`${program}-${index}`} translate="no" dir="ltr">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export function TrainingProgramsSection() {
  return (
    <section
      className="section-shell section-dark scroll-mt-24"
      id="training-plan"
    >
      <Container>
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between [&_.section-heading]:mb-0">
          <SectionHeading
            align="start"
            eyebrow="مجالات التدريب"
            title={<span className="text-white">برامج تلائم الأفراد والمؤسسات</span>}
            description={
              <span className="text-white/70">
                خطة تدريبية مرنة تغطي احتياجات التطوير الإداري والمهني والتقني.
              </span>
            }
          />
          <ButtonLink
            href="/contact"
            variant="gold"
            className="shrink-0 self-start lg:self-end"
          >
            اطلب برنامجاً لمؤسستك
            <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TRAINING_AREAS.map((area) => (
            <div
              key={area.title}
              className="flex items-center gap-4 rounded-xl border border-white/12 bg-white/[0.04] p-4 transition-colors hover:border-white/20 hover:bg-white/[0.07] sm:p-5"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.05] text-accent">
                <area.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-black text-white sm:text-base">
                  {area.title}
                </h3>
                <p className="mt-0.5 text-xs text-white/60">{area.count}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-white/12 bg-white/[0.03] p-5 sm:p-7 lg:mt-10">
          <p className="mb-5 border-b border-white/10 pb-3 text-xs font-extrabold tracking-wide text-accent">
            أبرز المحاور والبرامج المعتمدة
          </p>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {TRAINING_PROGRAMS.map((program) => (
              <li
                key={program}
                className="flex items-start gap-2.5 text-sm leading-6 text-white/80"
              >
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{renderProgramName(program)}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
