// تنفيذ الاختبار — أسئلة من الخادم (بلا إجابات)، تقديم، نتيجة + شهادة.
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangleIcon,
  ArrowLeftIcon,
  AwardIcon,
  BookOpenIcon,
  CheckCircleIcon,
  SpinnerIcon,
} from "@/components/icons";

type Question = {
  id: string;
  question: string;
  options: { key: string; text: string }[];
};

type Quiz = {
  id: string;
  title: string;
  passScore: number;
  questions: Question[];
};

type AttemptResult = {
  id: string;
  score: number;
  passed: boolean;
  certIssued: boolean;
};

export function QuizRunner({
  enrollmentId,
  courseSlug,
}: {
  enrollmentId: string;
  courseSlug: string;
}) {
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [noQuiz, setNoQuiz] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<AttemptResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const res = await fetch(
        `/api/quizzes/by-course/${encodeURIComponent(courseSlug)}`,
        { cache: "no-store" },
      );
      if (res.status === 404) {
        setNoQuiz(true);
        return;
      }
      if (res.ok) {
        setQuiz(await res.json());
      } else {
        const body = await res.json().catch(() => ({}));
        setLoadError(body.message ?? "تعذر تحميل الاختبار");
      }
    })().catch(() => setLoadError("تعذر تحميل الاختبار"));
  }, [courseSlug]);

  const allAnswered = quiz?.questions.every((q) => answers[q.id]) ?? false;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!quiz || !allAnswered) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/quizzes/${quiz.id}/attempts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enrollmentId, answers }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        setError(body?.message ?? "تعذر تقديم المحاولة");
        return;
      }
      setResult((await res.json()) as AttemptResult);
    } catch {
      setError(
        "تعذر الاتصال بخدمة الاختبار. إجاباتك محفوظة في هذه الصفحة ويمكنك إعادة المحاولة.",
      );
    } finally {
      setBusy(false);
    }
  }

  if (result) {
    return (
      <div
        className={`app-card p-8 text-center sm:p-10 ${
          result.passed
            ? "border-emerald-200 bg-emerald-50/70"
            : "border-amber-200 bg-amber-50/70"
        }`}
        role="status"
        aria-live="polite"
      >
        <div
          className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${
            result.passed
              ? "bg-emerald-100 text-emerald-800"
              : "bg-amber-100 text-amber-800"
          }`}
        >
          {result.passed ? (
            <AwardIcon className="h-7 w-7" />
          ) : (
            <AlertTriangleIcon className="h-7 w-7" />
          )}
        </div>

        <p className="text-4xl font-black tabular-nums text-secondary sm:text-5xl">
          {result.score}%
        </p>

        {result.passed ? (
          <>
            <p className="mt-3 flex items-center justify-center gap-2 text-lg font-black text-emerald-900">
              <CheckCircleIcon className="h-5 w-5 text-emerald-700" />
              ناجح — تهانينا بإتمام الاختبار
            </p>
            {result.certIssued && (
              <p className="mt-2 text-sm font-semibold text-emerald-800">
                صدرت شهادتك الرقمية تلقائيًا وأصبحت متاحة في سجل شهاداتك.
              </p>
            )}
            <Link
              href="/certificates"
              className="app-button app-button-primary mt-6 min-h-12 px-8"
            >
              عرض شهاداتي
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
          </>
        ) : (
          <>
            <p className="mt-3 text-lg font-black text-amber-900">
              لم تجتز هذه المرة — درجة النجاح{" "}
              <span className="tabular-nums">{quiz?.passScore ?? 70}%</span>
            </p>
            <p className="mt-2 text-sm leading-6 text-amber-800">
              راجع الدروس ثم أعد المحاولة. الحد الأقصى{" "}
              <span className="font-bold tabular-nums">3</span> محاولات خلال{" "}
              <span className="font-bold tabular-nums">24</span> ساعة.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setAnswers({});
                }}
                className="app-button app-button-primary min-h-12 px-8"
              >
                إعادة المحاولة
              </button>
              <Link
                href={`/courses/${courseSlug}/learn`}
                className="app-button app-button-outline min-h-12 px-6"
              >
                مراجعة الدروس
              </Link>
            </div>
          </>
        )}
      </div>
    );
  }

  if (loadError) {
    return (
      <div
        className="app-alert border-red-200 bg-red-50 text-danger"
        role="alert"
      >
        <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-danger">
          <AlertTriangleIcon className="h-5 w-5" />
        </div>
        <p className="font-bold">{loadError}</p>
      </div>
    );
  }

  if (noQuiz) {
    return (
      <div className="app-empty">
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-surface-soft text-secondary">
          <BookOpenIcon className="h-5 w-5" />
        </div>
        <p className="font-bold text-secondary">لا اختبار لهذه الدورة بعد</p>
        <p className="mt-1 text-sm text-muted">
          سيعلن المدرب عن موعد الاختبار النهائي فور اعتماده.
        </p>
        <Link
          href={`/courses/${courseSlug}/learn`}
          className="app-button app-button-outline mt-5 min-h-11 text-sm"
        >
          متابعة الدروس
          <ArrowLeftIcon className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  if (!quiz) {
    return (
      <div
        className="flex items-center justify-center gap-2.5 py-14 text-sm font-semibold text-muted"
        role="status"
        aria-live="polite"
      >
        <SpinnerIcon className="h-4 w-4 animate-spin text-secondary" />
        <span>جارٍ تحميل أسئلة الاختبار…</span>
      </div>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const progressPct = quiz.questions.length
    ? Math.round((answeredCount / quiz.questions.length) * 100)
    : 0;

  return (
    <form onSubmit={submit}>
      <div
        className="app-card sticky top-20 z-10 mb-6 bg-surface/95 p-4 backdrop-blur"
        aria-live="polite"
      >
        <div className="flex items-center justify-between gap-4 text-sm">
          <strong className="font-bold text-secondary">تقدم الاختبار</strong>
          <span className="font-bold tabular-nums text-muted">
            {answeredCount} من {quiz.questions.length}
          </span>
        </div>
        <div
          className="app-progress-track mt-2.5"
          role="progressbar"
          aria-label="الأسئلة المجابة"
          aria-valuemin={0}
          aria-valuemax={quiz.questions.length}
          aria-valuenow={answeredCount}
        >
          <div
            className="app-progress-fill transition-[width] duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <ol className="space-y-5">
        {quiz.questions.map((question, questionIndex) => (
          <li key={question.id} className="app-card p-5 sm:p-6">
            <fieldset>
              <legend className="text-base font-bold leading-7 text-secondary">
                <span className="ml-1.5 tabular-nums text-primary-dark">
                  {questionIndex + 1}.
                </span>
                {question.question}
              </legend>
              <div className="mt-4 space-y-2.5">
                {question.options.map((option) => {
                  const selected = answers[question.id] === option.key;
                  return (
                    <label
                      key={option.key}
                      className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                        selected
                          ? "border-secondary bg-surface-soft font-bold text-secondary ring-1 ring-secondary/15"
                          : "border-border bg-surface text-foreground hover:border-secondary/40 hover:bg-surface-soft/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name={question.id}
                        value={option.key}
                        checked={selected}
                        onChange={() =>
                          setAnswers((current) => ({
                            ...current,
                            [question.id]: option.key,
                          }))
                        }
                        className="h-4 w-4 shrink-0 accent-secondary"
                      />
                      <span className="leading-6">{option.text}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>

      {error && (
        <p
          className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-danger"
          role="alert"
        >
          {error}
        </p>
      )}

      <div className="mt-8 flex flex-col items-stretch gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium tabular-nums text-muted">
          أجبت على {answeredCount} من {quiz.questions.length}
        </p>
        <button
          type="submit"
          disabled={!allAnswered || busy}
          className="app-button app-button-primary min-h-12 px-10 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {busy && <SpinnerIcon className="h-4 w-4 animate-spin" />}
          <span>تقديم الإجابات</span>
        </button>
      </div>
      <p className="mt-3 text-xs tabular-nums text-muted">
        التصحيح خادمي — درجة النجاح المعتمدة {quiz.passScore}%.
      </p>
    </form>
  );
}
