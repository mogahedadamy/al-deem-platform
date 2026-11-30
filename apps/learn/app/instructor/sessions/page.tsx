import Link from "next/link";
import { auth } from "@/auth";
import { API_BASE } from "@/lib/api";
import {
  AlertTriangleIcon,
  CalendarIcon,
  ClockIcon,
  ExternalLinkIcon,
  RadioIcon,
} from "@/components/icons";
import { SessionActions } from "./session-actions";

export const metadata = { title: "الحصص المباشرة" };

type LiveSession = {
  id: string;
  courseId: string;
  title: string;
  status: string;
  startsAt: string;
  durationMin: number;
  timezone: string;
  recordingUrl?: string;
};

const STATUS_META: Record<string, { label: string; style: string }> = {
  scheduled: {
    label: "مجدولة",
    style: "border-border bg-surface-soft text-secondary",
  },
  join_open: {
    label: "الانضمام مفتوح",
    style: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
  live: {
    label: "مباشرة الآن",
    style: "border-red-200 bg-red-600 text-white",
  },
  ended: {
    label: "منتهية",
    style: "border-border bg-surface-soft text-muted",
  },
  recording_processing: {
    label: "جارٍ تجهيز التسجيل",
    style: "border-primary/35 bg-primary-light/60 text-primary-dark",
  },
  archived: {
    label: "مؤرشفة",
    style: "border-border bg-surface-soft text-muted",
  },
  cancelled: {
    label: "ملغاة",
    style: "border-red-200 bg-red-50 text-danger",
  },
};

export default async function InstructorSessionsPage() {
  const session = await auth();
  const token = (session as { accessToken?: string } | null)?.accessToken;
  const response = token
    ? await fetch(`${API_BASE}/live-sessions/mine`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      }).catch(() => null)
    : null;
  const data = response?.ok
    ? ((await response.json()) as { items: LiveSession[] })
    : null;

  return (
    <div className="flex flex-1 flex-col">
      <header className="app-header-band">
        <div className="app-container py-8 sm:py-10">
          <nav className="mb-3 text-sm text-muted" aria-label="مسار التنقل">
            <Link
              href="/dashboard"
              className="transition-colors hover:text-primary-dark"
            >
              لوحة المدرب
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="font-semibold text-secondary">الحصص المباشرة</span>
          </nav>
          <p className="app-kicker">مساحة المدرب</p>
          <h1 className="app-title">إدارة الحصص المباشرة</h1>
          <p className="app-description">
            تابع حالة حصصك، افتح الانضمام في الوقت المناسب، وأنهِ الحصة بعد اكتمالها.
            أنشئ الحصص من محرر الدورة المنشورة.
          </p>
        </div>
      </header>

      <div className="app-page flex-1">
        {!data ? (
          <div
            className="app-alert border-amber-200 bg-amber-50 text-amber-900"
            role="alert"
          >
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-800">
              <AlertTriangleIcon className="h-5 w-5" />
            </div>
            <p className="font-black">تعذر تحميل الحصص</p>
            <p className="mt-2 text-sm">تحقق من صلاحيات حسابك ثم أعد المحاولة.</p>
          </div>
        ) : data.items.length === 0 ? (
          <div className="app-empty">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-soft text-secondary">
              <RadioIcon className="h-5 w-5" />
            </div>
            <p className="font-bold text-secondary">لا توجد حصص مباشرة قادمة</p>
            <p className="mt-1.5 text-sm text-muted">
              بعد نشر دورة تتضمن حصصاً مباشرة، افتح محررها لجدولة أول حصة.
            </p>
            <Link
              href="/dashboard"
              className="app-button app-button-primary mt-5 min-h-11 text-sm"
            >
              العودة إلى دوراتي
            </Link>
          </div>
        ) : (
          <ul className="grid gap-4 lg:grid-cols-2">
            {data.items.map((item) => {
              const statusMeta = STATUS_META[item.status] ?? {
                label: item.status,
                style: "border-border bg-surface-soft text-secondary",
              };

              return (
                <li key={item.id} className="app-card p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h2 className="text-base font-black text-secondary">
                        {item.title}
                      </h2>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs tabular-nums text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarIcon className="h-3.5 w-3.5" />
                          {new Date(item.startsAt).toLocaleString("ar-EG", {
                            dateStyle: "medium",
                            timeStyle: "short",
                          })}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <ClockIcon className="h-3.5 w-3.5" />
                          {item.durationMin} دقيقة
                        </span>
                      </div>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${statusMeta.style}`}
                    >
                      {item.status === "live" && (
                        <RadioIcon className="h-3.5 w-3.5" />
                      )}
                      {statusMeta.label}
                    </span>
                  </div>

                  {item.recordingUrl && (
                    <a
                      href={item.recordingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary-dark underline underline-offset-4"
                    >
                      فتح التسجيل
                      <ExternalLinkIcon className="h-4 w-4" />
                    </a>
                  )}

                  <SessionActions session={item} />
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
