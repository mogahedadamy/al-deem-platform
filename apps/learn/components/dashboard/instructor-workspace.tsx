import Link from "next/link";
import {
  AlertTriangleIcon,
  BookOpenIcon,
  PlusIcon,
  RadioIcon,
} from "@/components/icons";

export type InstructorCourse = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  status: string;
  level: string;
  priceAmount: number;
  currency: string;
  reviewNotes?: string | null;
};

type Props = {
  courses: InstructorCourse[];
};

const COURSE_STATUS: Record<string, { label: string; style: string }> = {
  published: {
    label: "منشورة",
    style: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
  pending_review: {
    label: "بانتظار المراجعة",
    style: "border-amber-200 bg-amber-50 text-amber-800",
  },
  draft: {
    label: "مسودة",
    style: "border-border bg-surface-soft text-secondary",
  },
  archived: {
    label: "مؤرشفة",
    style: "border-border bg-surface-soft text-muted",
  },
};

function formatPrice(amount: number, currency: string) {
  if (amount <= 0) return "مجانًا";
  const unit = currency === "SDG" ? "ج.س" : currency;
  return `${amount.toLocaleString("en-US")} ${unit}`;
}

export function InstructorWorkspace({ courses }: Props) {
  const publishedCount = courses.filter((c) => c.status === "published").length;
  const pendingCount = courses.filter((c) => c.status === "pending_review").length;
  const draftCount = courses.filter((c) => c.status === "draft").length;

  const metrics = [
    { label: "إجمالي الدورات", value: courses.length },
    { label: "المنشورة", value: publishedCount },
    { label: "بانتظار المراجعة", value: pendingCount },
    { label: "مسودات", value: draftCount },
  ];

  return (
    <section aria-labelledby="my-courses" className="space-y-8">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="app-card p-4 sm:p-5">
            <p className="text-xs font-bold text-muted sm:text-sm">{metric.label}</p>
            <p className="mt-2 text-2xl font-black tabular-nums text-secondary sm:text-3xl">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      <div>
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <h2 id="my-courses" className="text-xl font-black text-secondary">
              دوراتي
            </h2>
            <span className="app-badge tabular-nums">{courses.length}</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/instructor/sessions"
              className="app-button app-button-outline min-h-11 text-sm"
            >
              <RadioIcon className="h-4 w-4" />
              الحصص المباشرة
            </Link>
            <Link
              href="/instructor/courses/new"
              className="app-button app-button-primary min-h-11 text-sm"
            >
              <PlusIcon className="h-4 w-4" />
              دورة جديدة
            </Link>
          </div>
        </div>

        {courses.length === 0 ? (
          <div className="app-empty">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-soft text-secondary">
              <BookOpenIcon className="h-5 w-5" />
            </div>
            <p className="font-bold text-secondary">لم تنشئ دورات بعد</p>
            <p className="mt-1 text-sm text-muted">
              ابدأ بإنشاء مسودتك الأولى، أضف المنهج والدروس، ثم أرسلها للمراجعة.
            </p>
            <Link
              href="/instructor/courses/new"
              className="app-button app-button-primary mt-5 min-h-11"
            >
              <PlusIcon className="h-4 w-4" />
              إنشاء أول دورة
            </Link>
          </div>
        ) : (
          <ul className="space-y-3">
            {courses.map((course) => {
              const statusMeta = COURSE_STATUS[course.status] ?? {
                label: course.status,
                style: "border-border bg-surface-soft text-secondary",
              };

              return (
                <li
                  key={course.id}
                  className="app-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-base font-bold text-secondary">
                        {course.title}
                      </h3>
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${statusMeta.style}`}
                      >
                        {statusMeta.label}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-1 text-sm text-muted">
                      {course.summary}
                    </p>
                    {course.reviewNotes && (
                      <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs leading-6 text-amber-900">
                        <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                        <p>
                          <strong className="font-bold">ملاحظات المراجعة:</strong>{" "}
                          {course.reviewNotes}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex w-full flex-wrap items-center justify-between gap-3 border-t border-border pt-3 sm:w-auto sm:shrink-0 sm:justify-end sm:border-t-0 sm:pt-0">
                    <span className="text-sm font-black tabular-nums text-secondary">
                      {formatPrice(course.priceAmount, course.currency)}
                    </span>
                    {course.status === "draft" ? (
                      <Link
                        href={`/instructor/courses/${course.id}/edit`}
                        className="app-button app-button-outline min-h-11 px-4 text-xs"
                      >
                        تحرير
                      </Link>
                    ) : (
                      <Link
                        href={`/instructor/courses/${course.id}/edit`}
                        className="app-button app-button-outline min-h-11 px-4 text-xs"
                      >
                        إدارة الدورة
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
