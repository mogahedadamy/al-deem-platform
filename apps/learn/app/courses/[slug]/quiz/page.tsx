// صفحة الاختبار — الطالب يجيب والتصحيح خادمي، النتيجة والشهادة فورًا.
import { auth } from "@/auth";
import Link from "next/link";
import { notFound } from "next/navigation";
import { apiGet, type MyEnrollment, type PublicCourse } from "@/lib/api";
import { AlertTriangleIcon, ArrowLeftIcon, LockIcon } from "@/components/icons";
import { QuizRunner } from "./quiz-client";

type Params = Promise<{ slug: string }>;

const API_PUB = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001/v1";

async function fetchCourse(slug: string): Promise<PublicCourse | null> {
  const res = await fetch(`${API_PUB}/public/courses/${encodeURIComponent(slug)}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) return null;
  return res.json() as Promise<PublicCourse>;
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const course = await fetchCourse(slug);
  return { title: course ? `اختبار ${course.title}` : "اختبار الدورة" };
}

export default async function QuizPage({ params }: { params: Params }) {
  const { slug } = await params;
  const session = await auth();
  const course = await fetchCourse(slug);
  if (!course) notFound();

  const enrollments = session
    ? await apiGet<{ items: MyEnrollment[] }>(session, "/me/enrollments")
    : null;
  const myEnrollment = (enrollments?.items ?? []).find(
    (e) => e.courseId === course.id,
  );
  const entitled = myEnrollment?.status === "completed";

  return (
    <div className="flex flex-1 flex-col">
      <header className="app-header-band">
        <div className="app-container max-w-3xl py-8">
          <nav className="mb-3 text-sm text-muted" aria-label="مسار التنقل">
            <Link
              href={`/courses/${slug}/learn`}
              className="transition-colors hover:text-primary-dark"
            >
              {course.title}
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="font-semibold text-secondary">الاختبار النهائي</span>
          </nav>
          <p className="app-kicker">تقييم نهائي</p>
          <h1 className="app-title">اختبار: {course.title}</h1>
          <p className="app-description">
            اجتياز الاختبار بنسبة{" "}
            <span className="font-bold tabular-nums text-secondary">70%</span>{" "}
            فأكثر يصدر شهادتك الرقمية تلقائيًا.
          </p>
        </div>
      </header>

      <div className="app-page max-w-3xl flex-1">
        {!session ? (
          <div className="app-card p-8 text-center">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-surface-soft text-secondary">
              <LockIcon className="h-5 w-5" />
            </div>
            <p className="font-bold text-secondary">سجّل الدخول لأداء الاختبار</p>
            <Link
              href={`/login?callbackUrl=${encodeURIComponent(`/courses/${slug}/quiz`)}`}
              className="app-button app-button-primary mt-5 min-h-11"
            >
              تسجيل الدخول
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
          </div>
        ) : !entitled ? (
          <div className="app-alert border-amber-200 bg-amber-50 text-amber-900">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-800">
              <AlertTriangleIcon className="h-5 w-5" />
            </div>
            <p className="font-bold text-amber-900">
              الاختبار متاح بعد إكمال جميع دروس الدورة
            </p>
            <p className="mt-1.5 text-sm text-amber-800">
              استكمل مشاهدة وقراءة جميع الدروس أولاً لتفعيل التقييم النهائي.
            </p>
            <Link
              href={`/courses/${slug}`}
              className="app-button app-button-primary mt-5 min-h-11 text-sm"
            >
              صفحة الدورة والتسجيل
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <QuizRunner enrollmentId={myEnrollment!.id} courseSlug={slug} />
        )}
      </div>
    </div>
  );
}
