import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowLeft, Check } from "lucide-react";
import {
  ButtonLink,
  Container,
  PageHero,
  SectionHeading,
} from "@/components/ui";
import {
  CREDENTIALS,
  PARTNERS,
  PILLARS,
  SITE,
  STATS,
  TEAM,
} from "@/lib/site-content";

export const metadata: Metadata = {
  title: "عن المركز",
  description: `تعرّف على ${SITE.nameAr} ورؤيته وفريقه وشراكاته واعتماداته.`,
};

const HIGHLIGHTS = [
  "محتوى عملي",
  "مدربون متخصصون",
  "متابعة رقمية",
  "شهادات موثقة",
] as const;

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

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="من نحن"
        title="مركز يبني القدرات ويحوّل المعرفة إلى أثر"
        description="نعمل مع الأفراد والمؤسسات لتقديم تدريب مهني واضح، عملي، ومرتبط باحتياجات سوق العمل."
      />

      <section className="section-shell bg-background">
        <Container className="grid items-center gap-10 lg:grid-cols-[.95fr_1.05fr] lg:gap-14">
          <div className="editorial-frame relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src="/brand/training-activity.png"
              alt="أنشطة وفعاليات مركز العميد للتدريب"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="origin-bottom scale-[1.28] object-cover object-bottom"
            />
          </div>

          <div className="min-w-0">
            <span className="section-kicker">قصتنا</span>
            <h2 className="text-3xl font-black leading-tight text-secondary [text-wrap:balance] lg:text-4xl">
              تدريب أقرب إلى الواقع وأكثر وضوحاً للمتعلم
            </h2>
            <p className="mt-5 max-w-[60ch] text-base leading-8 text-muted-foreground">
              بدأ المركز بهدف بسيط وواضح: جعل التدريب المتخصص متاحاً وعملياً، مع
              مسار يمكن للمتدرب متابعته وإثبات إنجازه. اليوم نجمع الخبرة
              التدريبية مع منصة رقمية تخدم الطالب والمدرب والمؤسسة.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-surface px-3.5 py-3 text-sm font-bold text-secondary"
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary-light text-primary-dark">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="section-shell section-soft">
        <Container>
          <SectionHeading
            align="start"
            eyebrow="ما يقود عملنا"
            title="رؤية ورسالة وقيم تتحول إلى ممارسة"
          />
          <div className="grid gap-8 md:grid-cols-3 lg:gap-10">
            {PILLARS.map((pillar, index) => (
              <article
                key={pillar.title}
                className="border-t-2 border-border pt-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-extrabold tracking-wider text-primary tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <pillar.icon
                    className="h-5 w-5 text-secondary"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 text-xl font-black text-secondary">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] leading-8 text-muted-foreground">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section
        aria-label="أرقام المركز"
        className="border-y border-border bg-surface"
      >
        <Container>
          <div className="grid grid-cols-2 sm:grid-cols-4">
            {STATS.map((stat, index) => (
              <div
                key={stat.label}
                className={[
                  "px-3 py-5 sm:px-5 sm:py-7 lg:px-6 lg:py-8",
                  index < 2 ? "border-b border-border sm:border-b-0" : "",
                  index % 2 === 0 ? "border-e border-border" : "",
                  index < STATS.length - 1
                    ? "sm:border-e sm:border-border"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <span
                  className="block h-0.5 w-6 bg-primary"
                  aria-hidden="true"
                />
                <strong className="mt-3 block text-2xl font-black tracking-tight text-secondary tabular-nums lg:text-3xl">
                  {stat.value}
                </strong>
                <p className="mt-1.5 text-sm font-extrabold text-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-shell bg-background">
        <Container>
          <SectionHeading
            align="start"
            eyebrow="فريقنا"
            title="خبرات تجمع المعرفة بالتطبيق"
            description="مدربون بخبرات متنوعة يقودون البرامج بأسلوب عملي يركز على النتائج."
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

      <section className="section-shell section-soft">
        <Container>
          <SectionHeading
            align="start"
            eyebrow="شركاؤنا"
            title="علاقات ترفع جودة التجربة التدريبية"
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
        </Container>
      </section>

      <section className="section-shell bg-background">
        <Container>
          <SectionHeading
            align="start"
            eyebrow="الاعتماد"
            title="وثائق واضحة تعزز الثقة"
            description="يمكنك الاطلاع على وثائق التسجيل والترخيص ونماذج الشهادات المعتمدة."
          />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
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

      <section className="section-dark border-t border-white/10 py-14 lg:py-16">
        <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <span className="section-kicker">ابدأ خطوتك القادمة</span>
            <h2 className="text-2xl font-black text-white [text-wrap:balance] sm:text-3xl">
              اختر برنامجك وابدأ التعلم بثقة
            </h2>
          </div>
          <ButtonLink href="/courses" variant="gold">
            تصفح الدورات
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
