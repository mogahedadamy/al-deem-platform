// التقارير — أرقام حية للإدارة من /erp/stats.
import { auth } from "@/auth";
import Link from "next/link";
import {
  AwardIcon,
  BarChartIcon,
  BookOpenIcon,
  CheckCircleIcon,
  ClockIcon,
  CreditCardIcon,
  InboxIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "@/components/icons";

export const metadata = { title: "التقارير" };

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001/v1";

const STATUS_AR: Record<string, string> = {
  active: "نشطة",
  completed: "مكتملة",
  pending_payment: "بانتظار الدفع",
  cancelled: "ملغاة",
  published: "منشورة",
  draft: "مسودة",
  pending_review: "بانتظار المراجعة",
  rejected: "مرفوضة",
  archived: "مؤرشفة",
  pending: "قيد المعالجة",
  approved: "معتمدة",
  printed: "مطبوعة",
  delivered: "مُسلّمة",
  new: "جديد",
  contacted: "تم التواصل",
  qualified: "مؤهّل",
  converted: "محوّل",
  lost: "مفقود",
};

const ar = (s: string) => STATUS_AR[s] ?? s;

type Stats = {
  enrollments: Record<string, number>;
  paymentsApprovedCount: number;
  paymentsApprovedSum: number;
  paymentsPendingCount: number;
  certificatesIssued: number;
  paperRequests: Record<string, number>;
  courses: Record<string, number>;
  // MVP R4-B
  leads: Record<string, number>;
  completionRate: number;
  quiz: { attempts: number; passed: number; avgScore?: number };
  liveSessions: { upcoming: number; attendance: number };
  courseSummary: { course: string; instructor: string; students: number }[];
};

export default async function ReportsPage() {
  const session = await auth();
  const token = (session as { accessToken?: string } | null)?.accessToken;

  if (!token) {
    return (
      <div className="app-page flex flex-1 items-center justify-center">
        <div className="app-card w-full max-w-md p-6 text-center">
          <ShieldCheckIcon className="mx-auto mb-3 h-8 w-8 text-primary-dark" />
          <h1 className="text-lg font-black text-secondary">سجّل الدخول أولًا</h1>
        </div>
      </div>
    );
  }

  const res = await fetch(`${API_BASE}/erp/stats`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) {
    return (
      <div className="app-page flex flex-1 items-center justify-center">
        <div className="app-card w-full max-w-md p-6 text-center">
          <ShieldCheckIcon className="mx-auto mb-3 h-8 w-8 text-primary-dark" />
          <h1 className="text-lg font-black text-secondary">التقارير</h1>
          <p className="mt-2 text-sm leading-7 text-muted">
            التقارير للفريق الإداري فقط.
          </p>
        </div>
      </div>
    );
  }

  const s = (await res.json()) as Stats;
  const enrollTotal = Object.values(s.enrollments).reduce((a, b) => a + b, 0);
  const courseTotal = Object.values(s.courses).reduce((a, b) => a + b, 0);
  const paperTotal = Object.values(s.paperRequests).reduce((a, b) => a + b, 0);
  const leadsTotal = Object.values(s.leads).reduce((a, b) => a + b, 0);

  const cards = [
    {
      label: "الدورات المنشورة",
      value: `${(s.courses.published ?? 0).toLocaleString("ar-EG")}`,
      hint: `من أصل ${courseTotal.toLocaleString("ar-EG")}`,
      Icon: BookOpenIcon,
    },
    {
      label: "التسجيلات",
      value: `${enrollTotal.toLocaleString("ar-EG")}`,
      hint: Object.entries(s.enrollments)
        .map(([k, v]) => `${ar(k)} ${v.toLocaleString("ar-EG")}`)
        .join(" · "),
      Icon: UsersIcon,
    },
    {
      label: "إيراد معتمد",
      value: `${Math.round(s.paymentsApprovedSum).toLocaleString("ar-EG")} ج.س`,
      hint: `${s.paymentsApprovedCount.toLocaleString("ar-EG")} دفعة معتمدة`,
      Icon: CreditCardIcon,
    },
    {
      label: "شهادات صادرة",
      value: `${s.certificatesIssued.toLocaleString("ar-EG")}`,
      hint: `${paperTotal.toLocaleString("ar-EG")} طلب نسخة ورقية`,
      Icon: AwardIcon,
    },
    {
      label: "نسبة الإكمال",
      value: `${s.completionRate}%`,
      hint: "من التسجيلات المدفوعة (نشطة + مكتملة)",
      Icon: CheckCircleIcon,
    },
    {
      label: "نتائج الاختبارات",
      value: `${s.quiz.avgScore ? Math.round(s.quiz.avgScore) : 0}%`,
      hint: `${s.quiz.passed.toLocaleString("ar-EG")} ناجح من ${s.quiz.attempts.toLocaleString("ar-EG")} محاولة`,
      Icon: BarChartIcon,
    },
    {
      label: "الاستفسارات",
      value: `${leadsTotal.toLocaleString("ar-EG")}`,
      hint: Object.entries(s.leads)
        .map(([k, v]) => `${ar(k)} ${v.toLocaleString("ar-EG")}`)
        .join(" · "),
      Icon: InboxIcon,
    },
    {
      label: "حصص مباشرة",
      value: `${s.liveSessions.upcoming.toLocaleString("ar-EG")}`,
      hint: `${s.liveSessions.attendance.toLocaleString("ar-EG")} حضور مسجّل — قادمة`,
      Icon: ClockIcon,
    },
  ];

  return (
    <div className="flex flex-1 flex-col">
      <header className="app-header-band">
        <div className="app-container py-7 sm:py-8">
          <nav
            className="mb-3 flex flex-wrap items-center gap-2 text-sm text-muted"
            aria-label="مسار التنقل"
          >
            <Link href="/" className="transition-colors hover:text-primary-dark">
              الرئيسية
            </Link>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <span className="font-semibold text-secondary">التقارير</span>
          </nav>
          <p className="app-kicker">مؤشرات التشغيل</p>
          <h1 className="app-title">التقارير</h1>
          <p className="app-description">
            نظرة حية على أداء المركز — أرقام مباشرة من قاعدة البيانات.
          </p>
        </div>
      </header>

      <div className="app-page flex-1">
        <section aria-label="المؤشرات التنفيذية">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {cards.map(({ label, value, hint, Icon }) => (
              <div
                key={label}
                className="app-card border-t-2 border-t-primary/45 p-4 sm:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-muted sm:text-sm">
                    {label}
                  </p>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-soft text-primary-dark">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 text-2xl font-black text-secondary tabular-nums sm:text-3xl">
                  {value}
                </p>
                {hint && (
                  <p className="mt-1.5 text-xs leading-5 text-muted tabular-nums">
                    {hint}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ملخص دورات المدرب — MVP تقارير */}
        <section className="app-card mt-8 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-black text-secondary">
                ملخص الدورات والمدربين
              </h2>
              <p className="mt-1 text-xs text-muted">
                عدد الطلاب المسجّلين (نشط/مكتمل) لكل دورة منشورة.
              </p>
            </div>
            <span className="app-badge border border-border bg-surface-soft text-secondary tabular-nums">
              {s.courseSummary.length.toLocaleString("ar-EG")} دورة
            </span>
          </div>

          {s.courseSummary.length === 0 ? (
            <p className="mt-4 py-6 text-center text-sm text-muted lg:hidden">
              لا دورات منشورة بعد
            </p>
          ) : (
            <ul
              className="mt-4 divide-y divide-border lg:hidden"
              aria-label="ملخص الدورات والمدربين"
            >
              {s.courseSummary.map((r) => (
                <li
                  key={r.course}
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-secondary">{r.course}</p>
                    <p className="mt-0.5 text-xs text-muted">{r.instructor}</p>
                  </div>
                  <span className="app-badge shrink-0 border border-primary/30 bg-primary-light text-secondary tabular-nums">
                    {r.students.toLocaleString("ar-EG")} طالب
                  </span>
                </li>
              ))}
            </ul>
          )}

          <p className="app-table-hint mt-4 hidden lg:block" id="courses-table-hint">
            يمكن تمرير الجدول أفقياً عند ضيق الشاشة، وتبقى الدورة في العمود الأول.
          </p>
          <div
            className="app-table-wrap hidden lg:block"
            tabIndex={0}
            role="region"
            aria-label="ملخص الدورات والمدربين"
            aria-describedby="courses-table-hint"
          >
            <table className="text-sm">
              <caption className="sr-only">
                عدد الطلاب النشطين والمكتملين لكل دورة منشورة
              </caption>
              <thead>
                <tr className="text-right">
                  <th scope="col">الدورة</th>
                  <th scope="col">المدرب</th>
                  <th scope="col">الطلاب</th>
                </tr>
              </thead>
              <tbody>
                {s.courseSummary.map((r) => (
                  <tr key={r.course}>
                    <td className="font-bold text-secondary">{r.course}</td>
                    <td className="text-muted">{r.instructor}</td>
                    <td className="font-black text-secondary tabular-nums">
                      {r.students.toLocaleString("ar-EG")}
                    </td>
                  </tr>
                ))}
                {s.courseSummary.length === 0 && (
                  <tr>
                    <td colSpan={3} className="py-6 text-center text-muted">
                      لا دورات منشورة بعد
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* تفصيل الدفعات والطلبات الورقية */}
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <section className="app-card p-5 sm:p-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-soft text-primary-dark">
                <AwardIcon className="h-4 w-4" />
              </span>
              <h2 className="text-base font-black text-secondary">
                النسخ الورقية
              </h2>
            </div>
            <dl className="mt-4 divide-y divide-border text-sm">
              {Object.entries(s.paperRequests).map(([st, n]) => (
                <div
                  key={st}
                  className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0"
                >
                  <dt className="text-muted">{ar(st)}</dt>
                  <dd className="font-black text-secondary tabular-nums">
                    {n.toLocaleString("ar-EG")}
                  </dd>
                </div>
              ))}
              {paperTotal === 0 && (
                <p className="py-2 text-muted">لا طلبات بعد</p>
              )}
            </dl>
          </section>

          <section className="app-card p-5 sm:p-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-soft text-primary-dark">
                <CreditCardIcon className="h-4 w-4" />
              </span>
              <h2 className="text-base font-black text-secondary">الدفعات</h2>
            </div>
            <dl className="mt-4 divide-y divide-border text-sm">
              <div className="flex items-center justify-between py-2.5 first:pt-0">
                <dt className="text-muted">معتمدة</dt>
                <dd className="font-black text-success tabular-nums">
                  {s.paymentsApprovedCount.toLocaleString("ar-EG")}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5 last:pb-0">
                <dt className="text-muted">بانتظار المراجعة</dt>
                <dd className="font-black text-primary-dark tabular-nums">
                  {s.paymentsPendingCount.toLocaleString("ar-EG")}
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}
