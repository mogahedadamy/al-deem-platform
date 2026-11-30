import Link from "next/link";
import { siteUrl } from "@/lib/site-url";
import {
  ArrowLeftIcon,
  ArrowUpLeftIcon,
  AwardIcon,
  BookOpenIcon,
  CheckCircleIcon,
} from "@/components/icons";

export type StudentEnrollment = {
  id: string;
  courseId: string;
  courseTitle: string;
  courseSlug: string;
  status: string;
  progressPct: number;
  priceAmount: number;
  currency: string;
};

type Props = {
  enrollments: StudentEnrollment[];
  certificateCount: number;
};

const ENROLLMENT_STATUS: Record<string, { label: string; style: string }> = {
  completed: {
    label: "مكتملة",
    style: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
  active: {
    label: "نشطة",
    style: "border-primary/35 bg-primary-light/70 text-primary-dark",
  },
  pending_payment: {
    label: "بانتظار اعتماد الدفع",
    style: "border-amber-200 bg-amber-50 text-amber-800",
  },
};

export function StudentWorkspace({ enrollments, certificateCount }: Props) {
  const completedCount = enrollments.filter((e) => e.status === "completed").length;

  return (
    <section aria-labelledby="student-courses" className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="app-card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-bold text-muted">دوراتي</p>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-soft text-secondary">
              <BookOpenIcon className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-black tabular-nums text-secondary">
            {enrollments.length}
          </p>
        </div>

        <div className="app-card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-bold text-muted">مكتملة</p>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <CheckCircleIcon className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-black tabular-nums text-secondary">
            {completedCount}
          </p>
        </div>

        <Link
          href="/certificates"
          className="app-card app-card-interactive group block border-primary/40 bg-primary-light/40 p-5 sm:p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-bold text-secondary">شهاداتي</p>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface text-primary-dark">
              <AwardIcon className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-3">
            <p className="text-3xl font-black tabular-nums text-primary-dark">
              {certificateCount}
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-primary-dark transition-transform group-hover:-translate-x-0.5">
              عرض الشهادات
              <ArrowUpLeftIcon className="h-3.5 w-3.5" />
            </span>
          </div>
        </Link>
      </div>

      <div>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <h2 id="student-courses" className="text-xl font-black text-secondary">
              دوراتي
            </h2>
            <span className="app-badge tabular-nums">{enrollments.length}</span>
          </div>
          <Link
            href={siteUrl("/courses")}
            className="app-button app-button-outline min-h-11 self-start text-sm sm:self-auto"
          >
            تصفّح الكتالوج
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
        </div>

        {enrollments.length === 0 ? (
          <div className="app-empty">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-soft text-secondary">
              <BookOpenIcon className="h-5 w-5" />
            </div>
            <p className="font-bold text-secondary">لم تسجّل في دورات بعد</p>
            <p className="mt-1 text-sm text-muted">
              تصفّح الكتالوج واختر برنامجك التدريبي الأول للبدء.
            </p>
            <Link
              href={siteUrl("/courses")}
              className="app-button app-button-primary mt-5 min-h-11"
            >
              تصفّح الدورات
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <ul className="space-y-3">
            {enrollments.map((enrollment) => {
              const active =
                enrollment.status === "active" || enrollment.status === "completed";
              const statusMeta = ENROLLMENT_STATUS[enrollment.status] ?? {
                label: "بانتظار اعتماد الدفع",
                style: "border-amber-200 bg-amber-50 text-amber-800",
              };
              const progress = Math.max(0, Math.min(100, enrollment.progressPct));

              return (
                <li
                  key={enrollment.id}
                  className="app-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-base font-bold text-secondary">
                        {enrollment.courseTitle}
                      </h3>
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${statusMeta.style}`}
                      >
                        {statusMeta.label}
                      </span>
                    </div>

                    <div className="flex max-w-sm items-center gap-3">
                      <div
                        className="app-progress-track flex-1"
                        role="progressbar"
                        aria-label={`تقدمك في دورة ${enrollment.courseTitle}`}
                        aria-valuenow={progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div
                          className="app-progress-fill transition-[width] duration-300"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <span className="shrink-0 text-xs font-bold tabular-nums text-secondary">
                        {progress}%
                      </span>
                    </div>
                  </div>

                  {active ? (
                    <div className="flex w-full flex-col gap-2 sm:w-auto sm:shrink-0 sm:flex-row">
                      <Link
                        href={`/courses/${enrollment.courseSlug}/learn`}
                        className="app-button app-button-primary min-h-11 text-sm"
                      >
                        متابعة التعلّم
                        <ArrowLeftIcon className="h-4 w-4" />
                      </Link>
                      {enrollment.status === "completed" && (
                        <Link
                          href={`/courses/${enrollment.courseSlug}/quiz`}
                          className="app-button app-button-outline min-h-11 text-sm"
                        >
                          الاختبار
                        </Link>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={`/courses/${enrollment.courseSlug}`}
                      className="app-button app-button-accent min-h-11 shrink-0 text-sm"
                    >
                      استكمال الدفع
                      <ArrowLeftIcon className="h-4 w-4" />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
