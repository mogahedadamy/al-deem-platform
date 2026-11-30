// لوحة الطالب/المدرب — صفحة محمية تعرض دوراتي وتقدمي.
// البيانات من core-api عبر session token (ID Token / access token).
import { auth } from "@/auth";
import Link from "next/link";
import { AlertTriangleIcon, ShieldIcon, UserIcon } from "@/components/icons";
import {
  StudentWorkspace,
  type StudentEnrollment,
} from "@/components/dashboard/student-workspace";
import {
  InstructorWorkspace,
  type InstructorCourse,
} from "@/components/dashboard/instructor-workspace";

export const metadata = { title: "لوحة التحكم" };

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) {
    return (
      <div className="app-page max-w-3xl">
        <div className="app-card p-8 text-center">
          <h1 className="text-xl font-black text-secondary">الجلسة غير نشطة</h1>
          <p className="mt-2 text-sm text-muted">
            سجّل الدخول للوصول إلى دوراتك وتقدمك التعليمي.
          </p>
          <Link href="/login" className="app-button app-button-primary mt-5 min-h-11">
            تسجيل الدخول
          </Link>
        </div>
      </div>
    );
  }

  const user = session.user as { name?: string | null; email?: string | null };
  const accessToken = (session as { accessToken?: string }).accessToken;

  let roles: string[] = [];
  let myCourses: InstructorCourse[] = [];
  let myEnrollments: StudentEnrollment[] = [];
  let myCertificateCount = 0;
  let apiError: string | null = null;

  if (accessToken) {
    const apiBase = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001/v1";
    try {
      const meRes = await fetch(`${apiBase}/me`, {
        headers: { Authorization: `Bearer ${accessToken}` },
        cache: "no-store",
      });
      if (meRes.ok) {
        const me = (await meRes.json()) as { roles?: string[] };
        roles = me.roles ?? [];
      } else {
        apiError = "تعذر التحقق من صلاحيات حسابك. أعد تسجيل الدخول أو حاول لاحقاً.";
      }

      const isInstructor = roles.some((r) =>
        ["instructor", "system_admin", "content_reviewer"].includes(r),
      );
      if (isInstructor) {
        const res = await fetch(`${apiBase}/me/courses`, {
          headers: { Authorization: `Bearer ${accessToken}` },
          cache: "no-store",
        });
        if (res.ok) {
          const data = (await res.json()) as { items: InstructorCourse[] };
          myCourses = data.items;
        } else {
          apiError ??= "تعذر تحميل دوراتك حالياً. حاول التحديث بعد قليل.";
        }
      }

      const enRes = await fetch(`${apiBase}/me/enrollments`, {
        headers: { Authorization: `Bearer ${accessToken}` },
        cache: "no-store",
      });
      if (enRes.ok) {
        const data = (await enRes.json()) as { items: StudentEnrollment[] };
        myEnrollments = data.items;
      } else {
        apiError ??= "تعذر تحميل دوراتك حالياً. لم يتأثر حسابك أو تسجيلاتك.";
      }

      const certRes = await fetch(`${apiBase}/me/certificates`, {
        headers: { Authorization: `Bearer ${accessToken}` },
        cache: "no-store",
      });
      if (certRes.ok) {
        const data = (await certRes.json()) as { items: unknown[] };
        myCertificateCount = data.items.length;
      } else {
        apiError ??= "تعذر تحميل الشهادات حالياً. حاول التحديث بعد قليل.";
      }
    } catch {
      apiError = "تعذر تحميل بياناتك — حاول لاحقًا";
    }
  } else {
    apiError = "تعذر الحصول على رمز الوصول";
  }

  const isInstructor = roles.some((r) =>
    ["instructor", "system_admin", "content_reviewer"].includes(r),
  );

  return (
    <div className="flex flex-1 flex-col">
      <header className="app-header-band">
        <div className="app-container py-8 sm:py-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="app-kicker">لوحة التحكم</p>
            {!apiError && (
              <span className="app-badge inline-flex items-center gap-1.5">
                {isInstructor ? (
                  <ShieldIcon className="h-3.5 w-3.5" />
                ) : (
                  <UserIcon className="h-3.5 w-3.5" />
                )}
                {isInstructor ? "مساحة المدرب" : "مساحة الطالب"}
              </span>
            )}
          </div>
          <h1 className="app-title">مرحبًا، {user.name ?? user.email}</h1>
          <p className="app-description">
            {apiError
              ? "تعذر تحميل مساحة حسابك حالياً."
              : isInstructor
                ? "تابع دوراتك التدريبية، المنهج والدروس، وحالة المراجعة والنشر."
                : "تابع دوراتك المسجّلة، نسبة إنجازك في الدروس، وشهاداتك المعتمدة."}
          </p>
        </div>
      </header>

      <div className="app-page flex-1">
        {apiError && (
          <div
            className="app-alert mb-6 border-amber-200 bg-amber-50 text-amber-900"
            role="alert"
          >
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-800">
              <AlertTriangleIcon className="h-5 w-5" />
            </div>
            <p className="font-bold">{apiError}</p>
            <a
              href="/dashboard"
              className="app-button app-button-outline mt-4 min-h-11"
            >
              إعادة المحاولة
            </a>
          </div>
        )}

        {!apiError &&
          (isInstructor ? (
            <InstructorWorkspace courses={myCourses} />
          ) : (
            <StudentWorkspace
              enrollments={myEnrollments}
              certificateCount={myCertificateCount}
            />
          ))}
      </div>
    </div>
  );
}
