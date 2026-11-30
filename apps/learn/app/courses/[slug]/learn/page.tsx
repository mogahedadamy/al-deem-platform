// صفحة الدورة للطالب المسجّل — دروس مع مشغل فيديو وتتبع مشاهدة.
// Server: يجلب دروس الدورة عبر entitlement API (نشط فقط) — client للتشغيل.
import { auth } from "@/auth";
import Link from "next/link";
import { notFound } from "next/navigation";
import { apiGet, type MyEnrollment, type PublicCourse } from "@/lib/api";
import {
  AlertTriangleIcon,
  ArrowLeftIcon,
  BookOpenIcon,
  CheckCircleIcon,
  LockIcon,
  RadioIcon,
} from "@/components/icons";
import { LessonPlayer } from "./player-client";
import { LiveSessionsList } from "./live-sessions";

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
  return { title: course ? `${course.title} — التعلّم` : "دورة" };
}

type LessonItem = {
  lessonId: string;
  title: string;
  type: string;
  viewed: boolean;
};

export default async function LearnCoursePage({ params }: { params: Params }) {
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

  const entitled =
    myEnrollment?.status === "active" || myEnrollment?.status === "completed";

  if (!entitled) {
    return (
      <div className="flex flex-1 flex-col">
        <header className="app-header-band">
          <div className="app-container max-w-5xl py-8">
            <nav className="mb-3 text-sm text-muted" aria-label="مسار التنقل">
              <Link href="/dashboard" className="transition-colors hover:text-primary-dark">
                لوحة التحكم
              </Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="font-semibold text-secondary">{course.title}</span>
            </nav>
            <p className="app-kicker">قاعة التعلّم</p>
            <h1 className="app-title">{course.title}</h1>
          </div>
        </header>
        <div className="app-page max-w-5xl flex-1">
          {myEnrollment ? (
            <div className="app-alert mx-auto max-w-md border-amber-200 bg-amber-50 text-amber-900">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-800">
                <AlertTriangleIcon className="h-5 w-5" />
              </div>
              <p className="font-bold text-amber-900">
                {myEnrollment.status === "pending_payment"
                  ? "تسجيلك بانتظار اعتماد الدفع"
                  : "تسجيلك غير نشط"}
              </p>
              <p className="mt-2 text-sm leading-6 text-amber-800">
                صفحة الدورة الرئيسية تعرض حالة الدفع ورفع الإيصال.
              </p>
              <Link
                href={`/courses/${slug}`}
                className="app-button app-button-primary mt-5 min-h-11 text-sm"
              >
                الذهاب لصفحة الدورة
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="app-card mx-auto max-w-md p-8 text-center">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-surface-soft text-secondary">
                <LockIcon className="h-5 w-5" />
              </div>
              <p className="font-bold text-secondary">لست مسجلًا في هذه الدورة</p>
              <p className="mt-1.5 text-sm text-muted">
                سجّل في البرنامج التدريبي لفتح جميع الدروس والاختبار النهائي.
              </p>
              <Link
                href={`/courses/${slug}`}
                className="app-button app-button-primary mt-5 min-h-11 text-sm"
              >
                سجّل الآن
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    );
  }

  const lessonsRes = await fetch(
    `${API_PUB}/me/enrollments/${myEnrollment!.id}/lessons?courseId=${course.id}`,
    {
      headers: {
        Authorization: `Bearer ${
          (session as { accessToken?: string } | null)?.accessToken
        }`,
      },
      cache: "no-store",
    },
  );
  const lessonsData = lessonsRes.ok
    ? ((await lessonsRes.json()) as { lessons: LessonItem[] })
    : { lessons: [] };
  const lessons = lessonsData.lessons;
  const viewedCount = lessons.filter((l) => l.viewed).length;
  const pct = lessons.length ? Math.round((viewedCount / lessons.length) * 100) : 0;

  return (
    <div className="flex flex-1 flex-col">
      <header className="app-header-band">
        <div className="app-container max-w-5xl py-7 sm:py-8">
          <nav className="mb-3 text-sm text-muted" aria-label="مسار التنقل">
            <Link href="/dashboard" className="transition-colors hover:text-primary-dark">
              لوحة التحكم
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="font-semibold text-secondary">{course.title}</span>
          </nav>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="app-kicker">قاعة التعلّم</p>
              <h1 className="app-title mt-1 text-2xl sm:text-3xl">{course.title}</h1>
            </div>

            <div className="flex shrink-0 flex-col gap-1.5 sm:min-w-44 sm:items-end">
              <div className="flex items-center gap-2 text-xs font-bold tabular-nums text-secondary">
                <span>
                  {viewedCount} من {lessons.length} درسًا
                </span>
                <span className="text-muted">·</span>
                <span className="text-primary-dark">{pct}%</span>
              </div>
              <div
                className="app-progress-track w-full sm:w-44"
                role="progressbar"
                aria-label="نسبة إنجاز الدورة"
                aria-valuenow={pct}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="app-progress-fill transition-[width] duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
              {myEnrollment!.status === "completed" && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-success">
                  <CheckCircleIcon className="h-3.5 w-3.5" />
                  دورة مكتملة
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="app-page max-w-5xl flex-1">
        {lessons.length === 0 ? (
          <div className="app-empty">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-surface-soft text-secondary">
              <BookOpenIcon className="h-5 w-5" />
            </div>
            <p className="font-bold text-secondary">لم تُضف دروس الدورة بعد</p>
            <p className="mt-1 text-sm text-muted">
              ستظهر الدروس هنا فور استكمالها من قِبل المدرب.
            </p>
          </div>
        ) : (
          <LessonPlayer
            enrollmentId={myEnrollment!.id}
            courseSlug={slug}
            lessons={lessons}
          />
        )}

        {course.hasLiveSessions && (
          <section
            className="mt-12 border-t border-border pt-10"
            aria-labelledby="live-sessions"
          >
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-soft text-secondary">
                <RadioIcon className="h-4 w-4" />
              </span>
              <h2 id="live-sessions" className="text-xl font-black text-secondary">
                الحصص المباشرة
              </h2>
            </div>
            <LiveSessionsList courseId={course.id} />
          </section>
        )}
      </div>
    </div>
  );
}
