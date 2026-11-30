// التقارير — أرقام حية للإدارة من /erp/stats.
import { auth } from "@/auth";
import Link from "next/link";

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
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        <p className="font-semibold text-secondary">سجّل الدخول أولًا</p>
      </div>
    );
  }

  const res = await fetch(`${API_BASE}/erp/stats`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        <p className="font-semibold text-secondary">
          التقارير للفريق الإداري فقط.
        </p>
      </div>
    );
  }
  const s = (await res.json()) as Stats;

  const enrollTotal = Object.values(s.enrollments).reduce((a, b) => a + b, 0);
  const courseTotal = Object.values(s.courses).reduce((a, b) => a + b, 0);
  const paperTotal = Object.values(s.paperRequests).reduce((a, b) => a + b, 0);

  const leadsTotal = Object.values(s.leads).reduce((a, b) => a + b, 0);
  const cards = [
    { label: "الدورات المنشورة", value: `${s.courses.published ?? 0}`, hint: `من أصل ${courseTotal}` },
    { label: "التسجيلات", value: `${enrollTotal}`, hint: Object.entries(s.enrollments).map(([k, v]) => `${ar(k)} ${v}`).join(" · ") },
    { label: "إيراد معتمد", value: `${Math.round(s.paymentsApprovedSum).toLocaleString("ar-EG")} ج.س`, hint: `${s.paymentsApprovedCount} دفعة معتمدة` },
    { label: "شهادات صادرة", value: `${s.certificatesIssued}`, hint: `${paperTotal} طلب نسخة ورقية` },
    { label: "نسبة الإكمال", value: `${s.completionRate}%`, hint: "من التسجيلات المدفوعة (نشطة + مكتملة)" },
    { label: "نتائج الاختبارات", value: `${s.quiz.avgScore ? Math.round(s.quiz.avgScore) : 0}%`, hint: `${s.quiz.passed} ناجح من ${s.quiz.attempts} محاولة` },
    { label: "الاستفسارات", value: `${leadsTotal}`, hint: Object.entries(s.leads).map(([k, v]) => `${ar(k)} ${v}`).join(" · ") },
    { label: "حصص مباشرة", value: `${s.liveSessions.upcoming}`, hint: `${s.liveSessions.attendance} حضور مسجّل — قادمة` },
  ];

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-border bg-surface">
        <div className="app-container py-8">
          <nav className="mb-3 text-sm text-muted" aria-label="مسار التنقل">
            <Link href="/" className="hover:text-primary">الرئيسية</Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-secondary">التقارير</span>
          </nav>
          <p className="app-kicker">مؤشرات التشغيل</p>
          <h1 className="app-title">التقارير</h1>
          <p className="app-description">نظرة حية على أداء المركز — أرقام مباشرة من قاعدة البيانات.</p>
        </div>
      </header>

      <div className="app-page flex-1">
        <div className="grid gap-4 max-sm:grid-cols-2 max-sm:gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <div
              key={c.label}
              className="app-card p-5 max-sm:p-3.5 sm:p-6"
            >
              <p className="text-sm text-muted max-sm:text-xs">{c.label}</p>
              <p className="mt-2 text-3xl font-black text-secondary max-sm:text-2xl">
                {c.value}
              </p>
              {c.hint && <p className="mt-1 text-xs text-muted">{c.hint}</p>}
            </div>
          ))}
        </div>

        {/* ملخص دورات المدرب — MVP تقارير */}
        <div className="app-card mt-8 p-5 sm:p-6">
          <h2 className="font-black text-secondary">ملخص الدورات والمدربين</h2>
          <p className="mt-1 text-xs text-muted">عدد الطلاب المسجّلين (نشط/مكتمل) لكل دورة منشورة.</p>
          {s.courseSummary.length === 0 ? (
            <p className="mt-4 py-4 text-center text-sm text-muted lg:hidden">لا دورات منشورة بعد</p>
          ) : (
            <ul className="mt-4 divide-y divide-border lg:hidden" aria-label="ملخص الدورات والمدربين">
              {s.courseSummary.map((r) => (
                <li key={r.course} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="font-bold text-secondary">{r.course}</p>
                    <p className="mt-0.5 text-xs text-muted">{r.instructor}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-primary-light px-3 py-1 text-xs font-black text-secondary">{r.students} طالب</span>
                </li>
              ))}
            </ul>
          )}
          <p className="app-table-hint mt-4 hidden lg:block" id="courses-table-hint">يمكن تمرير الجدول أفقياً عند ضيق الشاشة، وتبقى الدورة في العمود الأول.</p>
          <div className="app-table-wrap hidden lg:block" tabIndex={0} role="region" aria-label="ملخص الدورات والمدربين" aria-describedby="courses-table-hint">
            <table className="text-sm">
              <caption className="sr-only">عدد الطلاب النشطين والمكتملين لكل دورة منشورة</caption>
              <thead>
                <tr className="border-b border-border text-right text-muted">
                  <th scope="col" className="py-2 pl-3 font-semibold">الدورة</th>
                  <th scope="col" className="py-2 pl-3 font-semibold">المدرب</th>
                  <th scope="col" className="py-2 pl-3 font-semibold">الطلاب</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {s.courseSummary.map((r) => (
                  <tr key={r.course}>
                    <td className="py-2.5 pl-3 font-medium text-secondary">{r.course}</td>
                    <td className="py-2.5 pl-3 text-muted">{r.instructor}</td>
                    <td className="py-2.5 pl-3 font-bold text-secondary">{r.students}</td>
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
        </div>

        {/* تفصيل الدفعات والطلبات الورقية */}
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <div className="app-card p-5 sm:p-6">
            <h2 className="font-bold text-secondary">النسخ الورقية</h2>
            <dl className="mt-3 space-y-2 text-sm">
              {Object.entries(s.paperRequests).map(([st, n]) => (
                <div key={st} className="flex justify-between">
                  <dt className="text-muted">{ar(st)}</dt>
                  <dd className="font-bold text-secondary">{n}</dd>
                </div>
              ))}
              {paperTotal === 0 && <p className="text-muted">لا طلبات بعد</p>}
            </dl>
          </div>
          <div className="app-card p-5 sm:p-6">
            <h2 className="font-bold text-secondary">الدفعات</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">معتمدة</dt>
                <dd className="font-bold text-secondary">
                  {s.paymentsApprovedCount}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">بانتظار المراجعة</dt>
                <dd className="font-bold text-secondary">
                  {s.paymentsPendingCount}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
