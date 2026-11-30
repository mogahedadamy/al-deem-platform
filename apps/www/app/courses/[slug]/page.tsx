import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  BookOpenCheck,
  Check,
  Clock3,
  LockKeyhole,
  Radio,
  ShieldCheck,
} from "lucide-react";
import { getCourse, getCourseOutline, RequestError } from "@/lib/api";
import { ErrorState, formatPrice, LevelBadge } from "@/components/catalog";
import { LEARN_URL } from "@/lib/portal-url";
import { SITE } from "@/lib/site-content";
import { ButtonLink, Container } from "@/components/ui";

type Params = Promise<{ slug: string }>;

const BENEFITS = [
  "وصول منظم إلى محتوى البرنامج",
  "متابعة واضحة للتقدم والإنجاز",
  "اختبار نهائي وفق متطلبات البرنامج",
  "شهادة إلكترونية قابلة للتحقق",
] as const;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const course = await getCourse(slug);
    return {
      title: course.title,
      description: course.summary,
      alternates: { canonical: `/courses/${slug}` },
      openGraph: {
        title: course.title,
        description: course.summary,
        type: "website",
        locale: "ar_SD",
        images: course.coverImageUrl ? [course.coverImageUrl] : undefined,
      },
    };
  } catch {
    return { title: "الدورة غير متاحة" };
  }
}

function localImage(url: string | null): string | null {
  if (!url) return null;
  if (url.startsWith("/")) return url;
  try {
    const parsed = new URL(url);
    return parsed.hostname.endsWith("alameedtraining.com")
      ? parsed.pathname
      : null;
  } catch {
    return null;
  }
}

export default async function CourseDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  let course: Awaited<ReturnType<typeof getCourse>> | null = null;
  let outline: Awaited<ReturnType<typeof getCourseOutline>> | null = null;
  let error: string | null = null;

  try {
    [course, outline] = await Promise.all([
      getCourse(slug),
      getCourseOutline(slug),
    ]);
  } catch (reason) {
    if (reason instanceof RequestError && reason.status === 404) notFound();
    error =
      reason instanceof RequestError ? reason.message : "تعذر تحميل الدورة";
  }

  if (error) {
    return (
      <Container className="py-16">
        <ErrorState message={error} />
      </Container>
    );
  }
  if (!course) return null;

  const lessonCount = (outline?.sections ?? []).reduce(
    (total, section) => total + section.lessons.length,
    0,
  );
  const image = localImage(course.coverImageUrl);
  const readyForEnrollment = lessonCount > 0;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.summary,
    provider: {
      "@type": "Organization",
      name: SITE.nameAr,
      sameAs: "https://alameedtraining.com",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="section-dark border-b border-white/10">
        <Container className="py-10 lg:py-16">
          <nav
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-white/60"
            aria-label="مسار التنقل"
          >
            <Link
              href="/"
              className="underline-offset-4 transition-colors hover:text-white hover:underline max-lg:inline-flex max-lg:min-h-11 max-lg:min-w-11 max-lg:items-center"
            >
              الرئيسية
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/courses"
              className="underline-offset-4 transition-colors hover:text-white hover:underline max-lg:inline-flex max-lg:min-h-11 max-lg:min-w-11 max-lg:items-center"
            >
              الدورات
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white/85" aria-current="page">
              {course.title}
            </span>
          </nav>

          <div className="grid items-center gap-9 lg:grid-cols-[1.12fr_.88fr]">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <LevelBadge level={course.level} />
                {course.hasLiveSessions && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-red-400/30 bg-red-500/15 px-3 py-1 text-xs font-bold text-red-100">
                    <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                    يتضمن بثاً مباشراً
                  </span>
                )}
              </div>

              <h1 className="mt-5 max-w-3xl text-3xl font-black leading-[1.35] tracking-[-0.03em] text-white [text-wrap:balance] sm:text-4xl lg:text-5xl">
                {course.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/75 lg:text-lg">
                {course.summary}
              </p>

              <div className="mt-7 flex flex-wrap gap-5 border-t border-white/12 pt-5 text-sm font-bold text-white/80">
                <span className="inline-flex items-center gap-2 tabular-nums">
                  <Clock3 className="h-4 w-4 text-accent" aria-hidden="true" />
                  {course.durationHours} ساعة
                </span>
                <span className="inline-flex items-center gap-2 tabular-nums">
                  <BookOpenCheck
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                  {lessonCount > 0 ? `${lessonCount} درس` : "منهج قيد الإعداد"}
                </span>
                <span className="inline-flex items-center gap-2">
                  <BadgeCheck
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                  شهادة رقمية
                </span>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04]">
              {image ? (
                <Image
                  src={image}
                  alt={`غلاف دورة ${course.title}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center">
                  <BookOpenCheck
                    className="h-14 w-14 text-white/25"
                    aria-hidden="true"
                  />
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="section-shell">
        <Container className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
          <aside className="card p-6 lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1">
            <p className="text-xs font-extrabold text-muted-foreground">
              رسوم البرنامج
            </p>
            <p className="mt-1.5 text-3xl font-black text-secondary tabular-nums">
              {formatPrice(course.priceAmount, course.currency)}
            </p>

            <dl className="mt-6 divide-y divide-border border-y border-border text-sm">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-muted-foreground">المستوى</dt>
                <dd className="font-bold text-secondary">
                  <LevelBadge level={course.level} />
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-muted-foreground">المدة التدريبية</dt>
                <dd className="font-bold text-secondary tabular-nums">
                  {course.durationHours} ساعة
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-muted-foreground">اللغة</dt>
                <dd className="font-bold text-secondary">العربية</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-muted-foreground">الشهادة</dt>
                <dd className="font-bold text-secondary">متاحة بعد النجاح</dd>
              </div>
            </dl>

            {readyForEnrollment ? (
              <a
                href={`${LEARN_URL}/courses/${encodeURIComponent(course.slug)}`}
                className="button button-primary mt-6 w-full"
              >
                سجّل في البرنامج
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="mt-6 flex min-h-12 items-center justify-center rounded-xl bg-muted px-4 text-sm font-black text-muted-foreground">
                يفتح التسجيل بعد اكتمال المنهج
              </span>
            )}

            <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-surface-soft p-3.5 text-xs leading-6 text-muted-foreground">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-success"
                aria-hidden="true"
              />
              <span>لن تُقبل أي دفعة قبل اكتمال محتوى البرنامج ونشره.</span>
            </div>
          </aside>

          <div className="min-w-0 space-y-10 lg:col-start-1 lg:row-start-1">
            <section aria-labelledby="course-about">
              <h2
                id="course-about"
                className="text-2xl font-black text-secondary"
              >
                عن البرنامج
              </h2>
              <p className="mt-4 max-w-[68ch] whitespace-pre-line text-base leading-8 text-muted-foreground">
                {course.description || course.summary}
              </p>
            </section>

            <section
              aria-labelledby="course-benefits"
              className="border-t border-border pt-8"
            >
              <h2
                id="course-benefits"
                className="text-2xl font-black text-secondary"
              >
                ما الذي تحصل عليه؟
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {BENEFITS.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 text-sm font-bold text-secondary"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary-light text-primary-dark">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="outline"
              className="border-t border-border pt-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2
                    id="outline"
                    className="text-2xl font-black text-secondary"
                  >
                    محتوى البرنامج
                  </h2>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    تعرف على الوحدات والدروس قبل التسجيل.
                  </p>
                </div>
                {lessonCount > 0 && (
                  <span className="rounded-full border border-border bg-surface-soft px-3.5 py-1.5 text-xs font-extrabold text-secondary tabular-nums">
                    {lessonCount} درس
                  </span>
                )}
              </div>

              {outline && outline.sections.length > 0 ? (
                <ol className="mt-5 space-y-4">
                  {outline.sections.map((section, index) => (
                    <li key={section.id} className="card overflow-hidden">
                      <div className="flex items-center gap-3 border-b border-border bg-surface-soft px-5 py-4">
                        <span className="grid h-8 min-w-8 place-items-center rounded-lg bg-secondary px-2 text-xs font-black text-white tabular-nums">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-black text-secondary">
                          {section.title}
                        </h3>
                      </div>
                      <ul className="divide-y divide-border">
                        {section.lessons.map((lesson) => (
                          <li
                            key={lesson.id}
                            className="flex items-center justify-between gap-4 px-5 py-4 text-sm"
                          >
                            <span className="font-bold text-foreground">
                              {lesson.title}
                            </span>
                            <span className="inline-flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
                              {lesson.isFreePreview ? (
                                <span className="rounded-full bg-primary-light px-2.5 py-1 font-bold text-primary-dark">
                                  معاينة مجانية
                                </span>
                              ) : (
                                <LockKeyhole
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-6">
                  <p className="font-black text-amber-900">
                    المنهج قيد الإعداد للنشر
                  </p>
                  <p className="mt-2 text-sm leading-7 text-amber-800">
                    نعمل على مراجعة وحدات هذا البرنامج قبل فتح التسجيل لضمان
                    تجربة تعليمية مكتملة.
                  </p>
                </div>
              )}
            </section>
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-surface-soft py-10">
        <Container className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-black text-secondary">
              هل تحتاج مساعدة قبل التسجيل؟
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              سيساعدك فريقنا في اختيار البرنامج المناسب.
            </p>
          </div>
          <ButtonLink href="/contact" variant="secondary">
            تواصل مع الفريق
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
