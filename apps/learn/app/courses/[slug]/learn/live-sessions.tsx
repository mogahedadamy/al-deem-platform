// حصص الدورة المباشرة — تُعرض في صفحة التعلّم للطالب المسجّل.
"use client";

import { useEffect, useState } from "react";
import {
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  ExternalLinkIcon,
  RadioIcon,
  SpinnerIcon,
} from "@/components/icons";

type LiveSession = {
  id: string;
  title: string;
  status: string;
  startsAt: string;
  durationMin: number;
  timezone: string;
  joinWindowMin: number;
  joinUrl?: string;
};

const STATUS_LABEL: Record<string, string> = {
  scheduled: "مجدولة",
  join_open: "نافذة الانضمام مفتوحة",
  live: "مباشرة الآن",
  ended: "انتهت",
  recording_processing: "جارٍ معالجة التسجيل",
  archived: "مؤرشفة",
  cancelled: "ملغاة",
};

const STATUS_STYLE: Record<string, string> = {
  live: "border-red-200 bg-red-600 text-white",
  join_open: "border-emerald-200 bg-emerald-600 text-white",
  scheduled: "border-border bg-surface-soft text-secondary",
  ended: "border-border bg-surface-soft text-muted",
  cancelled: "border-red-200 bg-red-50 text-danger",
};

function joinWindowOpen(session: LiveSession): boolean {
  const start = new Date(session.startsAt).getTime();
  const now = Date.now();
  const opensAt = start - session.joinWindowMin * 60_000;
  const endsAt = start + session.durationMin * 60_000;
  return now >= opensAt && now <= endsAt;
}

export function LiveSessionsList({ courseId }: { courseId: string }) {
  const [sessions, setSessions] = useState<LiveSession[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [joining, setJoining] = useState<string | null>(null);
  const [joinUrl, setJoinUrl] = useState<{ id: string; url?: string } | null>(null);

  useEffect(() => {
    (async () => {
      const res = await fetch(
        `/api/courses/${encodeURIComponent(courseId)}/live-sessions`,
        { cache: "no-store" },
      );
      if (res.ok) {
        const data = (await res.json()) as { items: LiveSession[] };
        setSessions(data.items);
      } else if (res.status !== 403) {
        setError("تعذر جلب الحصص المباشرة");
      }
    })();
  }, [courseId]);

  async function join(id: string) {
    setJoining(id);
    setError(null);
    const res = await fetch(`/api/live-sessions/${encodeURIComponent(id)}/join`, {
      method: "POST",
    });
    setJoining(null);
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      setJoinUrl({ id, url: data.joinUrl });
    } else {
      setError(data.message ?? "تعذر الانضمام");
    }
  }

  if (error) {
    return (
      <p
        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-danger"
        role="alert"
      >
        {error}
      </p>
    );
  }
  if (sessions === null) return null;
  if (sessions.length === 0) {
    return (
      <div className="app-empty py-8">
        <p className="text-sm text-muted">
          لا حصص مباشرة مجدولة لهذه الدورة حاليًا.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sessions.map((item) => {
        const canJoin =
          (item.status === "join_open" || item.status === "scheduled") &&
          joinWindowOpen(item);
        const active = item.status === "live" || canJoin;
        const isJoining = joining === item.id;

        return (
          <div
            key={item.id}
            className={`app-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 ${
              item.status === "live"
                ? "border-red-200 bg-red-50/70"
                : item.status === "join_open"
                  ? "border-emerald-200 bg-emerald-50/70"
                  : ""
            }`}
          >
            <div className="min-w-0">
              <p className="font-bold text-secondary">{item.title}</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs tabular-nums text-muted">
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

            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                  STATUS_STYLE[item.status] ??
                  "border-border bg-surface-soft text-muted"
                }`}
              >
                {item.status === "live" && <RadioIcon className="h-3.5 w-3.5" />}
                {STATUS_LABEL[item.status] ?? item.status}
              </span>
              {active && (
                <button
                  type="button"
                  onClick={() => void join(item.id)}
                  disabled={isJoining}
                  className="app-button app-button-primary min-h-11 px-5 text-sm disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isJoining && <SpinnerIcon className="h-4 w-4 animate-spin" />}
                  <span>انضم</span>
                </button>
              )}
            </div>
          </div>
        );
      })}

      {joinUrl && (
        <div
          className="flex flex-wrap items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900"
          role="status"
          aria-live="polite"
        >
          <CheckCircleIcon className="h-4 w-4 shrink-0 text-emerald-700" />
          <span>تم تسجيل حضورك</span>
          {joinUrl.url && (
            <>
              <span aria-hidden="true">—</span>
              <a
                href={joinUrl.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 font-bold underline underline-offset-4"
              >
                افتح الاجتماع
                <ExternalLinkIcon className="h-3.5 w-3.5" />
              </a>
            </>
          )}
        </div>
      )}
    </div>
  );
}
