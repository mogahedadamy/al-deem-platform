// صفحة الدورة في learn — تفاصيل + outline + تدفق التسجيل والدفع.
// Server component: يجلب البيانات، وEnrollButton client للتفاعل.
import { auth } from "@/auth";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteUrl } from "@/lib/site-url";
import {
  apiGet,
  type MyEnrollment,
  type MyPayment,
  type PublicCourse,
  type PublicOutline,
} from "@/lib/api";
import { paymentDetails } from "@/lib/payment-details";
import {
  AlertTriangleIcon,
  ArrowLeftIcon,
  BookOpenIcon,
  CheckCircleIcon,
  ClockIcon,
  FileTextIcon,
  LockIcon,
  PlayIcon,
  RadioIcon,
} from "@/components/icons";
import { EnrollButton, SubmitPaymentForm } from "./client";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const course = await fetchCourse(slug);
  return { title: course?.title ?? "دورة" };
}

const API_PUB = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001/v1";

async function fetchCourse(slug: string): Promise<PublicCourse | null> {
  const res = await fetch(`${API_PUB}/public/courses/${encodeURIComponent(slug)}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) return null;
  return res.json() as Promise<PublicCourse>;
}

async function fetchOutline(slug: string): Promise<PublicOutline | null> {
  const res = await fetch(
    `${API_PUB}/public/courses/${encodeURIComponent(slug)}/outline`,
    { next: { revalidate: 60 } },
  );
  if (!res.ok) return null;
  return res.json() as Promise<PublicOutline>;
}

const STATUS_LABEL: Record<string, string> = {
  pending_payment: "بانتظار الدفع",
  active: "نشطة — تابع التعلم",
  completed: "مكتملة",
  cancelled: "ملغاة",
};

function formatPrice(amount: number, currency: string) {
  if (amount <= 0) return "مجانًا";
  const unit = currency === "SDG" ? "ج.س" : currency;
  return `${amount.toLocaleString("en-US")} ${unit}`;
}

export default async function CoursePage({ params }: { params: Params }) {
  const { slug } = await params;
  const session = await auth();

  const [course, outline] = await Promise.all([fetchCourse(slug), fetchOutline(slug)]);
  if (!course) notFound();

  const enrollments = await apiGet<{ items: MyEnrollment[] }>(session, "/me/enrollments");
  const myEnrollment = (enrollments?.items ?? []).find(
    (e) => e.courseId === course.id,
  );
  const payments = await apiGet<{ items: MyPayment[] }>(session, "/me/payments");
  const latestPayment = (payments?.items ?? []).find(
    (p) => p.enrollmentId === myEnrollment?.id,
  );

  const lessonCount =
    outline?.sections.reduce((acc, section) => acc + section.lessons.length, 0) ?? 0;
  const details = paymentDetails();

  return (
    <div className="flex flex-1 flex-col">
      <header className="app-header-ink">
        <div className="app-container py-9 sm:py-12">
          <nav
            className="mb-4 flex flex-wrap items-center gap-2 text-sm text-white/75"
            aria-label="مسار التنقل"
          >
            <Link href="/" className="transition-colors hover:text-white">
              الرئيسية
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-white">{course.title}</span>
          </nav>

          <p className="text-xs font-extrabold tracking-wide text-primary">
            تفاصيل البرنامج التدريبي
          </p>
          <h1 className="mt-2 max-w-3xl text-2xl font-black leading-tight text-white sm:text-4xl">
            {course.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-8 text-white/80 sm:text-base">
            {course.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs font-bold text-white/90 sm:text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 tabular-nums">
              <ClockIcon className="h-4 w-4 text-primary" />
              {course.durationHours} ساعة تدريبية
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 tabular-nums">
              <BookOpenIcon className="h-4 w-4 text-primary" />
              {lessonCount} درسًا
            </span>
            {course.hasLiveSessions && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/15 px-3 py-1.5 text-primary-light">
                <RadioIcon className="h-4 w-4 text-primary" />
                بث مباشر + محتوى مسجل
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="app-page flex-1">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-start lg:gap-10">
          <section aria-labelledby="outline">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 id="outline" className="text-xl font-black text-secondary">
                مسار الدورة
              </h2>
              <span className="app-badge tabular-nums">{lessonCount} درسًا</span>
            </div>

            {outline && outline.sections.length > 0 ? (
              <ol className="space-y-4">
                {outline.sections.map((section, index) => (
                  <li key={section.id} className="app-card overflow-hidden">
                    <div className="flex items-center gap-3 border-b border-border bg-surface-soft/70 px-4 py-3.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-secondary text-xs font-bold tabular-nums text-white">
                        {index + 1}
                      </span>
                      <h3 className="font-bold text-secondary">{section.title}</h3>
                    </div>
                    <ul className="divide-y divide-border">
                      {section.lessons.map((lesson) => {
                        const unlocked =
                          lesson.isFreePreview ||
                          myEnrollment?.status === "active" ||
                          myEnrollment?.status === "completed";
                        return (
                          <li
                            key={lesson.id}
                            className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
                          >
                            <span
                              className={`flex min-w-0 items-center gap-2.5 ${
                                unlocked ? "font-medium text-foreground" : "text-muted"
                              }`}
                            >
                              {unlocked ? (
                                lesson.type === "video" ? (
                                  <PlayIcon className="h-4 w-4 shrink-0 text-primary-dark" />
                                ) : (
                                  <FileTextIcon className="h-4 w-4 shrink-0 text-secondary" />
                                )
                              ) : (
                                <LockIcon className="h-4 w-4 shrink-0 text-muted" />
                              )}
                              <span className="truncate">{lesson.title}</span>
                            </span>
                            {lesson.isFreePreview && (
                              <span className="shrink-0 rounded-md border border-primary/30 bg-primary-light/60 px-2 py-0.5 text-xs font-bold text-primary-dark">
                                معاينة مجانية
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="app-empty">
                <p className="text-sm text-muted">لم يُضف مسار الدورة بعد.</p>
              </div>
            )}
          </section>

          <aside className="max-lg:order-first lg:sticky lg:top-24">
            <div className="app-card p-5 sm:p-6">
              <p className="text-xs font-bold text-muted">رسوم الالتحاق</p>
              <p className="mt-1 text-3xl font-black tabular-nums text-secondary">
                {formatPrice(course.priceAmount, course.currency)}
              </p>

              <dl className="mt-5 divide-y divide-border border-y border-border text-sm">
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-muted">المدة</dt>
                  <dd className="font-bold tabular-nums text-secondary">
                    {course.durationHours} ساعة
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-muted">الدروس</dt>
                  <dd className="font-bold tabular-nums text-secondary">
                    {lessonCount}
                  </dd>
                </div>
                {course.hasLiveSessions && (
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-muted">الحصص</dt>
                    <dd className="font-bold text-primary-dark">بث مباشر + مسجل</dd>
                  </div>
                )}
              </dl>

              <div className="mt-6">
                {!session ? (
                  <Link
                    href={`/login?callbackUrl=${encodeURIComponent(`/courses/${slug}`)}`}
                    className="app-button app-button-primary min-h-12 w-full"
                  >
                    سجّل الدخول للتسجيل
                    <ArrowLeftIcon className="h-4 w-4" />
                  </Link>
                ) : !myEnrollment ? (
                  lessonCount > 0 ? (
                    <EnrollButton courseId={course.id} />
                  ) : (
                    <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-center text-sm font-semibold text-amber-900">
                      يفتح التسجيل بعد اكتمال مراجعة المنهج.
                    </p>
                  )
                ) : myEnrollment.status === "pending_payment" ? (
                  <div className="space-y-3">
                    <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-sm font-bold tabular-nums text-amber-900">
                      {STATUS_LABEL[myEnrollment.status]} —{" "}
                      {formatPrice(myEnrollment.priceAmount, myEnrollment.currency)}
                    </p>
                    {latestPayment?.status === "rejected" ? (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
                        <p className="flex items-center gap-2 font-bold">
                          <AlertTriangleIcon className="h-4 w-4 shrink-0 text-danger" />
                          رُفض الدفع:
                        </p>
                        <p className="mt-1 leading-6">
                          {latestPayment.rejectionReason ||
                            "يرجى مراجعة بيانات التحويل ثم رفع إيصال جديد."}
                        </p>
                      </div>
                    ) : latestPayment ? (
                      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-center text-sm text-amber-900">
                        <p className="font-black">استلمنا إيصال التحويل</p>
                        <p className="mt-1 leading-6">
                          الإيصال قيد المراجعة من الموظف المالي. سنرسل لك إشعاراً فور اتخاذ القرار.
                        </p>
                      </div>
                    ) : null}

                    {(!latestPayment || latestPayment.status === "rejected") &&
                      (details ? (
                        <SubmitPaymentForm enrollmentId={myEnrollment.id} details={details} />
                      ) : (
                        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                          <p className="font-black">التسجيل متوقف مؤقتاً لهذه الدورة</p>
                          <p className="mt-1 leading-6">
                            لم يكتمل إعداد بيانات الدفع الرسمية بعد. لن نطلب منك رفع إيصال قبل ظهور بيانات التحويل المعتمدة.
                          </p>
                          <a
                            href={siteUrl("/contact")}
                            className="mt-3 inline-flex min-h-11 items-center font-black underline underline-offset-4"
                          >
                            تواصل مع فريق التسجيل
                          </a>
                        </div>
                      ))}
                  </div>
                ) : myEnrollment.status === "active" || myEnrollment.status === "completed" ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800">
                      <CheckCircleIcon className="h-4 w-4 shrink-0" />
                      <span>
                        أنت مسجل — الدروس مفتوحة
                        {myEnrollment.status === "completed" && " (مكتملة)"}
                      </span>
                    </div>
                    <Link
                      href={`/courses/${slug}/learn`}
                      className="app-button app-button-primary min-h-12 w-full"
                    >
                      متابعة التعلّم
                      <ArrowLeftIcon className="h-4 w-4" />
                    </Link>
                    {myEnrollment.status === "completed" && (
                      <Link
                        href={`/courses/${slug}/quiz`}
                        className="app-button app-button-outline min-h-12 w-full"
                      >
                        الاختبار النهائي
                      </Link>
                    )}
                  </div>
                ) : (
                  <p className="text-center text-sm text-muted">
                    {STATUS_LABEL[myEnrollment.status]}
                  </p>
                )}
              </div>

              <p className="mt-4 text-center text-xs leading-5 text-muted">
                الدفع عبر التحويل البنكي — ارفع إيصال التحويل ويعتمده الموظف المالي.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
