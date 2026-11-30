"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangleIcon,
  ArrowLeftIcon,
  CheckCircleIcon,
  CheckIcon,
  ChevronDownIcon,
  ExternalLinkIcon,
  FileTextIcon,
  PlayIcon,
  SpinnerIcon,
} from "@/components/icons";

type LessonItem = {
  lessonId: string;
  title: string;
  type: string;
  viewed: boolean;
};

type LessonContent = {
  lessonId: string;
  title: string;
  type: string;
  content: string;
  videoUrl: string;
};

export function LessonPlayer({
  enrollmentId,
  courseSlug,
  lessons,
}: {
  enrollmentId: string;
  courseSlug: string;
  lessons: LessonItem[];
}) {
  const [activeId, setActiveId] = useState(lessons[0]?.lessonId ?? "");
  const [content, setContent] = useState<LessonContent | null>(null);
  const [viewed, setViewed] = useState<Set<string>>(
    new Set(lessons.filter((lesson) => lesson.viewed).map((lesson) => lesson.lessonId)),
  );
  const [loading, setLoading] = useState(Boolean(activeId));
  const [completing, setCompleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [indexOpen, setIndexOpen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!activeId) return;
    let cancelled = false;
    fetch(
      `/api/lessons/view?enrollmentId=${encodeURIComponent(enrollmentId)}&lessonId=${encodeURIComponent(activeId)}`,
      { cache: "no-store" },
    )
      .then(async (response) => {
        if (!response.ok) {
          const body = await response.json().catch(() => ({}));
          throw new Error(body.message ?? "تعذر جلب الدرس");
        }
        return response.json() as Promise<LessonContent>;
      })
      .then((data) => {
        if (!cancelled) {
          setContent(data);
          setError(null);
        }
      })
      .catch((reason: Error) => {
        if (!cancelled) setError(reason.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [activeId, enrollmentId, reloadKey]);

  function selectLesson(id: string) {
    if (id === activeId) return;
    setLoading(true);
    setError(null);
    setFeedback(null);
    setContent(null);
    setActiveId(id);
    setIndexOpen(false);
  }

  async function completeCurrent() {
    if (!activeId || viewed.has(activeId) || completing) return true;
    setCompleting(true);
    setError(null);
    const response = await fetch("/api/lessons/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enrollmentId, lessonId: activeId }),
    }).catch(() => null);
    setCompleting(false);
    if (!response?.ok) {
      const body = response ? await response.json().catch(() => ({})) : {};
      setError((body as { message?: string }).message ?? "تعذر حفظ التقدم");
      return false;
    }
    setViewed((previous) => new Set(previous).add(activeId));
    setFeedback("تم حفظ تقدمك في هذا الدرس.");
    return true;
  }

  async function completeAndNext() {
    if (!(await completeCurrent())) return;
    const index = lessons.findIndex((lesson) => lesson.lessonId === activeId);
    if (index >= 0 && index < lessons.length - 1) {
      selectLesson(lessons[index + 1].lessonId);
    }
  }

  const allViewed = lessons.length > 0 && viewed.size === lessons.length;
  const activeIndex = lessons.findIndex((lesson) => lesson.lessonId === activeId);
  const activeLesson = lessons[activeIndex];

  const lessonList = (
    <ol className="max-h-[60vh] divide-y divide-border overflow-y-auto">
      {lessons.map((lesson, index) => {
        const active = lesson.lessonId === activeId;
        const complete = viewed.has(lesson.lessonId);
        return (
          <li key={lesson.lessonId}>
            <button
              type="button"
              onClick={() => selectLesson(lesson.lessonId)}
              className={`flex min-h-12 w-full items-center gap-3 px-4 py-3 text-right text-sm transition-colors ${
                active
                  ? "bg-surface-soft font-bold text-secondary"
                  : "text-foreground/85 hover:bg-surface-soft/50"
              }`}
              aria-current={active ? "step" : undefined}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums ${
                  complete
                    ? "bg-emerald-600 text-white"
                    : active
                      ? "bg-secondary text-white"
                      : "bg-surface-soft text-muted"
                }`}
                aria-hidden="true"
              >
                {complete ? <CheckIcon className="h-3.5 w-3.5" /> : index + 1}
              </span>
              <span className="min-w-0 flex-1 truncate">{lesson.title}</span>
              <span className="sr-only">{complete ? "مكتمل" : "غير مكتمل"}</span>
              {lesson.type === "video" ? (
                <PlayIcon className="h-3.5 w-3.5 shrink-0 text-muted" />
              ) : (
                <FileTextIcon className="h-3.5 w-3.5 shrink-0 text-muted" />
              )}
            </button>
          </li>
        );
      })}
    </ol>
  );

  return (
    <div>
      <div className="app-card mb-4 overflow-hidden lg:hidden">
        <button
          type="button"
          onClick={() => setIndexOpen((value) => !value)}
          className="flex min-h-12 w-full items-center justify-between gap-3 px-4 py-3 text-right font-bold text-secondary"
          aria-expanded={indexOpen}
          aria-controls="mobile-lesson-index"
        >
          <span className="min-w-0">
            <span className="block text-xs font-semibold tabular-nums text-muted">
              فهرس الدروس · {activeIndex + 1} من {lessons.length}
            </span>
            <span className="block truncate">{activeLesson?.title}</span>
          </span>
          <ChevronDownIcon
            className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
              indexOpen ? "rotate-180" : ""
            }`}
          />
        </button>
        {indexOpen && (
          <div id="mobile-lesson-index" className="border-t border-border">
            {lessonList}
          </div>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <div className="app-card overflow-hidden">
            {loading ? (
              <div
                className="flex aspect-video animate-pulse flex-col items-center justify-center gap-3 bg-surface-soft"
                aria-busy="true"
              >
                <div className="h-12 w-12 rounded-full bg-border" />
                <div className="h-3 w-32 rounded-full bg-border" />
                <span className="sr-only">جارٍ تحميل الدرس</span>
              </div>
            ) : error ? (
              <div
                className="flex aspect-video flex-col items-center justify-center gap-4 px-6 text-center text-danger"
                role="alert"
              >
                <AlertTriangleIcon className="h-6 w-6" />
                <span className="text-sm font-semibold">{error}</span>
                <button
                  type="button"
                  onClick={() => {
                    setLoading(true);
                    setError(null);
                    setReloadKey((key) => key + 1);
                  }}
                  className="app-button app-button-outline min-h-11"
                >
                  إعادة المحاولة
                </button>
              </div>
            ) : content?.type === "video" && content.videoUrl ? (
              <div>
                <video
                  key={content.lessonId}
                  controls
                  preload="metadata"
                  playsInline
                  className="aspect-video w-full bg-black"
                  onEnded={() => void completeAndNext()}
                  onError={() =>
                    setError(
                      "تعذر تشغيل الفيديو من شبكة المحتوى. تحقق من اتصالك ثم أعد المحاولة.",
                    )
                  }
                >
                  <source src={content.videoUrl} />
                  متصفحك لا يدعم تشغيل الفيديو.
                </video>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface-soft px-4 py-2.5 text-xs text-muted">
                  <span>تعذّر التشغيل؟</span>
                  <a
                    href={content.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1 font-bold text-primary-dark underline underline-offset-4"
                  >
                    افتح الفيديو من مصدر CDN
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center gap-2.5 bg-surface-soft px-6 text-center text-muted">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface text-secondary">
                  <FileTextIcon className="h-5 w-5" />
                </span>
                <p className="text-sm font-semibold text-secondary">
                  درس نصي — اقرأ المحتوى بالأسفل
                </p>
              </div>
            )}
          </div>

          <div className="mt-5">
            <h2 className="text-xl font-black text-secondary">
              {content?.title ?? "اختر درسًا"}
            </h2>
            {content?.type !== "video" && content?.content && (
              <article className="app-card mt-4 whitespace-pre-wrap p-5 text-base leading-8 text-foreground/90 sm:p-6">
                {content.content}
              </article>
            )}
            {content?.type !== "video" && content && !viewed.has(content.lessonId) && (
              <button
                type="button"
                onClick={() => void completeAndNext()}
                disabled={completing}
                className="app-button app-button-primary mt-5 min-h-11 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {completing && <SpinnerIcon className="h-4 w-4 animate-spin" />}
                <span>أكملت قراءة الدرس</span>
              </button>
            )}

            <p
              className="mt-3 min-h-6 text-sm font-semibold text-success"
              role="status"
              aria-live="polite"
            >
              {feedback}
            </p>

            <div
              className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5"
              aria-label="التنقل بين الدروس"
            >
              <button
                type="button"
                disabled={activeIndex <= 0}
                onClick={() => selectLesson(lessons[activeIndex - 1].lessonId)}
                className="app-button app-button-outline min-h-11 disabled:cursor-not-allowed disabled:opacity-45"
              >
                الدرس السابق
              </button>
              {activeIndex < lessons.length - 1 ? (
                <button
                  type="button"
                  onClick={() => void completeAndNext()}
                  disabled={completing}
                  className="app-button app-button-primary min-h-11 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {completing && <SpinnerIcon className="h-4 w-4 animate-spin" />}
                  <span>حفظ والدرس التالي</span>
                  <ArrowLeftIcon className="h-4 w-4" />
                </button>
              ) : (
                <a
                  href={`/courses/${courseSlug}/quiz`}
                  className="app-button app-button-gold min-h-11"
                >
                  الانتقال إلى الاختبار
                  <ArrowLeftIcon className="h-4 w-4" />
                </a>
              )}
            </div>

            {allViewed && (
              <div className="mt-6 flex flex-wrap items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm font-semibold text-emerald-800">
                <CheckCircleIcon className="h-4 w-4 shrink-0" />
                <span>
                  أكملت كل دروس الدورة —{" "}
                  <a
                    href={`/courses/${courseSlug}/quiz`}
                    className="font-bold underline underline-offset-4 max-lg:inline-flex max-lg:min-h-11 max-lg:items-center"
                  >
                    ابدأ الاختبار النهائي
                  </a>{" "}
                  لإصدار الشهادة بعد النجاح.
                </span>
              </div>
            )}
          </div>
        </div>

        <aside className="hidden lg:block" aria-label="فهرس دروس الدورة">
          <div className="app-card sticky top-24 overflow-hidden">
            <div className="flex items-center justify-between border-b border-border bg-surface-soft/70 px-4 py-3.5">
              <h3 className="text-sm font-black text-secondary">فهرس الدروس</h3>
              <span className="text-xs font-bold tabular-nums text-muted">
                {viewed.size}/{lessons.length}
              </span>
            </div>
            {lessonList}
          </div>
        </aside>
      </div>
    </div>
  );
}
