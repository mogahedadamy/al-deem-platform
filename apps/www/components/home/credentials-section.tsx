import type { ReactNode } from "react";
import Image from "next/image";
import { Container, SectionHeading } from "@/components/ui";
import { CREDENTIALS, PARTNERS } from "@/lib/site-content";

const PARTNER_ACRONYMS = /\b(BIA|GITC)\b/g;

function renderPartnerName(name: string): ReactNode {
  const parts = name.split(PARTNER_ACRONYMS);
  if (parts.length === 1) return name;

  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <span key={`${name}-${index}`} translate="no" dir="ltr">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export function CredentialsSection() {
  return (
    <section className="section-shell bg-background">
      <Container>
        <SectionHeading
          align="start"
          eyebrow="شراكات واعتمادات"
          title="ثقة مبنية على توثيق وشراكات حقيقية"
          description="نعرض وثائق المركز وشراكاته بوضوح لتتمكن من اتخاذ قرارك بثقة."
        />

        <div className="grid divide-y divide-border overflow-hidden rounded-[var(--radius-lg,1.25rem)] border border-border bg-surface md:grid-cols-3 md:divide-x md:divide-x-reverse md:divide-y-0">
          {PARTNERS.map((partner) => (
            <article
              key={partner.name}
              className="flex items-center gap-4 p-5 lg:p-6"
            >
              <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-surface-soft/50 p-2 md:h-20 md:w-24">
                <Image
                  src={partner.image}
                  alt={`شعار ${partner.name}`}
                  fill
                  sizes="96px"
                  className="object-contain p-1.5"
                />
              </div>
              <div className="min-w-0">
                <span className="block text-xs font-extrabold text-primary-dark">
                  {partner.label}
                </span>
                <h3 className="mt-1 text-sm font-black leading-6 text-secondary">
                  {renderPartnerName(partner.name)}
                </h3>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:mt-10 lg:grid-cols-4">
          {CREDENTIALS.map((credential) => (
            <figure key={credential.title} className="card overflow-hidden">
              <div className="bg-surface-soft p-2.5 sm:p-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-border/80 bg-surface">
                  <Image
                    src={credential.src}
                    alt={credential.title}
                    fill
                    sizes="(max-width: 640px) 46vw, 23vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <figcaption className="border-t border-border px-3.5 py-3 sm:px-4 sm:py-3.5">
                <span className="block text-xs font-extrabold text-primary-dark">
                  {credential.label}
                </span>
                <p className="mt-1 text-sm font-black text-secondary">
                  {credential.title}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
