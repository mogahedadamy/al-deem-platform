// مراجعة المحتوى — content_reviewer/system_admin: قائمة النشر والقرار.
import { auth } from "@/auth";
import Link from "next/link";
import {
  BookOpenIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  ClockIcon,
  CreditCardIcon,
  ExternalLinkIcon,
  FileTextIcon,
  ShieldCheckIcon,
} from "@/components/icons";
import { ReviewActions } from "./client";

export const metadata = { title: "مراجعة المحتوى" };

type Course = {
  id: string;
  title: string;
  summary: string;
  slug: string;
  status: string;
  level: string;
  description: string;
  durationHours: number;
  priceAmount: number;
  currency: string;
};

type Outline = {
  sections: {
    id: string;
    title: string;
    lessons: {
      id: string;
      title: string;
      type: string;
      content?: string | null;
      videoUrl?: string | null;
      isFreePreview?: boolean;
    }[];
  }[];
};

type Quiz = {
  title: string;
  passScore: number;
  questions: {
    id: string;
    question: string;
    points: number;
    options: { key: string; text: string; correct: boolean }[];
  }[];
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001/v1";

function levelLabel(level: string) {
  if (level === "beginner") return "مبتدئ";
  if (level === "advanced") return "متقدم";
  return "متوسط";
}

export default async function ReviewPage() {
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

  const res = await fetch(`${API_BASE}/review/courses?pageSize=50`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) {
    return (
      <div className="app-page flex flex-1 items-center justify-center">
        <div className="app-card w-full max-w-md p-6 text-center">
          <ShieldCheckIcon className="mx-auto mb-3 h-8 w-8 text-primary-dark" />
          <h1 className="text-lg font-black text-secondary">مراجعة المحتوى</h1>
          <p className="mt-2 text-sm leading-7 text-muted">
            مراجعة المحتوى لمراجعي المحتوى فقط — لا تملك الصلاحية.
          </p>
        </div>
      </div>
    );
  }

  const data = (await res.json()) as { items: Course[]; total: number };
  const outlines = new Map<string, Outline>();
  const quizzes = new Map<string, Quiz>();
  await Promise.all(
    data.items.map(async (course) => {
      const headers = { Authorization: `Bearer ${token}` };
      const [outlineResponse, quizResponse] = await Promise.all([
        fetch(`${API_BASE}/courses/${course.id}/outline`, {
          headers,
          cache: "no-store",
        }),
        fetch(`${API_BASE}/review/courses/${course.id}/quiz`, {
          headers,
          cache: "no-store",
        }),
      ]);
      if (outlineResponse.ok) {
        outlines.set(course.id, (await outlineResponse.json()) as Outline);
      }
      if (quizResponse.ok) {
        quizzes.set(course.id, (await quizResponse.json()) as Quiz);
      }
    }),
  );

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
            <span className="font-semibold text-secondary">مراجعة المحتوى</span>
          </nav>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="app-kicker">ضمان الجودة</p>
              <h1 className="app-title">دورات بانتظار المراجعة</h1>
              <p className="app-description">
                النشر يعرض الدورة للجمهور فورًا. الرفض يعيدها مسودة مع ملاحظاتك للمدرب.
              </p>
            </div>
            <span className="app-badge shrink-0 self-start border border-primary/30 bg-primary-light text-secondary tabular-nums sm:self-end">
              <BookOpenIcon className="h-3.5 w-3.5 text-primary-dark" />
              {data.total} بانتظار المراجعة
            </span>
          </div>
        </div>
      </header>

      <div className="app-page flex-1">
        {data.items.length === 0 ? (
          <div className="app-empty">
            <CheckCircleIcon className="mx-auto mb-3 h-8 w-8 text-success" />
            <p className="font-bold text-secondary">لا دورات بانتظار المراجعة</p>
          </div>
        ) : (
          <ul className="space-y-4">
            {data.items.map((c) => {
              const outline = outlines.get(c.id);
              const lessonCount =
                outline?.sections.reduce(
                  (count, section) => count + section.lessons.length,
                  0,
                ) ?? 0;
              const quiz = quizzes.get(c.id);

              return (
                <li
                  key={c.id}
                  className="app-card flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-start lg:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg font-black text-secondary">
                      {c.title}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-sm leading-7 text-muted">
                      {c.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="app-badge border border-border bg-surface-soft text-secondary">
                        المستوى: {levelLabel(c.level)}
                      </span>
                      <span className="app-badge border border-border bg-surface-soft text-secondary tabular-nums">
                        <ClockIcon className="h-3.5 w-3.5 text-muted" />
                        {c.durationHours} ساعة
                      </span>
                      <span className="app-badge border border-primary/30 bg-primary-light text-secondary tabular-nums">
                        <CreditCardIcon className="h-3.5 w-3.5 text-primary-dark" />
                        {c.priceAmount.toLocaleString("ar-EG")}{" "}
                        {c.currency === "SDG" ? "ج.س" : c.currency}
                      </span>
                    </div>

                    {c.description && (
                      <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
                        {c.description}
                      </p>
                    )}

                    <details className="group mt-4 rounded-xl border border-border bg-surface-soft/55 text-sm">
                      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2.5 font-bold text-secondary [&::-webkit-details-marker]:hidden">
                        <span className="inline-flex items-center gap-2">
                          <BookOpenIcon className="h-4 w-4 shrink-0 text-primary-dark" />
                          <span>مراجعة المنهج</span>
                          <span className="rounded-full bg-surface px-2 py-0.5 text-xs font-semibold text-muted tabular-nums">
                            {lessonCount} درس
                          </span>
                        </span>
                        <ChevronDownIcon className="h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
                      </summary>
                      <div className="space-y-3 border-t border-border px-4 py-3.5">
                        {(outline?.sections ?? []).map((section) => (
                          <div key={section.id} className="space-y-1.5">
                            <p className="font-bold text-secondary">
                              {section.title}
                            </p>
                            <ul className="space-y-2 border-s-2 border-border ps-3 text-muted">
                              {section.lessons.map((lesson) => (
                                <li key={lesson.id} className="space-y-1">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-bold text-foreground">
                                      {lesson.title}
                                    </span>
                                    <span className="rounded-md bg-surface px-2 py-0.5 text-xs text-muted">
                                      {lesson.type}
                                    </span>
                                    {lesson.isFreePreview && (
                                      <span className="rounded-md bg-primary-light px-2 py-0.5 text-xs font-semibold text-primary-dark">
                                        معاينة مجانية
                                      </span>
                                    )}
                                  </div>
                                  {lesson.content && (
                                    <p
                                      className="whitespace-pre-line text-xs leading-6 text-muted"
                                      dir="auto"
                                    >
                                      {lesson.content.length > 400
                                        ? `${lesson.content.slice(0, 400)}…`
                                        : lesson.content}
                                    </p>
                                  )}
                                  {lesson.videoUrl && (
                                    <a
                                      href={lesson.videoUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-primary-dark underline underline-offset-4 hover:text-primary"
                                    >
                                      <span>فتح الفيديو</span>
                                      <ExternalLinkIcon className="h-3.5 w-3.5" />
                                    </a>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </details>

                    {quiz && (
                      <details className="group mt-3 rounded-xl border border-primary/25 bg-primary-light/30 text-sm">
                        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2.5 font-bold text-secondary [&::-webkit-details-marker]:hidden">
                          <span className="inline-flex flex-wrap items-center gap-2">
                            <FileTextIcon className="h-4 w-4 shrink-0 text-primary-dark" />
                            <span>مراجعة الاختبار: {quiz.title}</span>
                            <span className="rounded-full bg-surface px-2 py-0.5 text-xs font-semibold text-muted tabular-nums">
                              {quiz.questions.length} سؤال
                            </span>
                          </span>
                          <ChevronDownIcon className="h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
                        </summary>
                        <div className="space-y-3 border-t border-primary/20 px-4 py-3.5">
                          {quiz.questions.map((question, index) => (
                            <div key={question.id} className="space-y-1.5">
                              <p className="font-bold text-secondary">
                                <span className="tabular-nums">{index + 1}.</span>{" "}
                                {question.question}{" "}
                                <span className="text-xs font-semibold text-muted tabular-nums">
                                  ({question.points} درجة)
                                </span>
                              </p>
                              <ul className="space-y-1 text-muted">
                                {question.options.map((option) => (
                                  <li
                                    key={option.key}
                                    className={`flex items-start gap-2 ${
                                      option.correct
                                        ? "font-bold text-success"
                                        : ""
                                    }`}
                                  >
                                    {option.correct ? (
                                      <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                                    ) : (
                                      <span
                                        aria-hidden="true"
                                        className="mt-2 h-2 w-2 shrink-0 rounded-full border border-muted/60"
                                      />
                                    )}
                                    <span>{option.text}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </details>
                    )}
                  </div>
                  <ReviewActions courseId={c.id} />
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
