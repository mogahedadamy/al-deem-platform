"use client";

import { useState } from "react";
import { PlusIcon, SpinnerIcon } from "@/components/icons";

type DraftQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
};

type LessonOption = {
  id: string;
  title: string;
  sectionTitle: string;
};

type Props = {
  courseId: string;
  lessons: LessonOption[];
  busy: boolean;
  onError: (message: string) => void;
  onCreateQuiz: (payload: Record<string, unknown>) => Promise<boolean>;
};

export function QuizBuilder({
  courseId,
  lessons,
  busy,
  onError,
  onCreateQuiz,
}: Props) {
  const [quizTitle, setQuizTitle] = useState("الاختبار النهائي");
  const [quizLessonId, setQuizLessonId] = useState(lessons[0]?.id ?? "");
  const [questions, setQuestions] = useState<DraftQuestion[]>([
    { question: "", options: ["", ""], correctIndex: 0 },
  ]);

  const effectiveLessonId = quizLessonId || lessons[0]?.id || "";

  function updateQuestion(index: number, patch: Partial<DraftQuestion>) {
    setQuestions((current) =>
      current.map((question, itemIndex) =>
        itemIndex === index ? { ...question, ...patch } : question,
      ),
    );
  }

  function updateOption(
    questionIndex: number,
    optionIndex: number,
    text: string,
  ) {
    setQuestions((current) =>
      current.map((question, itemIndex) => {
        if (itemIndex !== questionIndex) return question;
        return {
          ...question,
          options: question.options.map((option, index) =>
            index === optionIndex ? text : option,
          ),
        };
      }),
    );
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!effectiveLessonId) {
      onError("أضف درساً واحداً على الأقل ثم اختر الدرس المرتبط بالاختبار.");
      return;
    }
    const valid = questions.every(
      (question) =>
        question.question.trim() &&
        question.options.filter((option) => option.trim()).length >= 2,
    );
    if (!valid) {
      onError("أدخل نص كل سؤال وخيارين على الأقل لكل سؤال.");
      return;
    }

    const ok = await onCreateQuiz({
      courseId,
      lessonId: effectiveLessonId,
      title: quizTitle.trim(),
      questions: questions.map((question, position) => ({
        question: question.question.trim(),
        position: position + 1,
        points: 1,
        options: question.options
          .filter((option) => option.trim())
          .map((text, optionIndex) => ({
            key: String.fromCharCode(65 + optionIndex),
            text: text.trim(),
            correct: optionIndex === question.correctIndex,
          })),
      })),
    });

    if (ok) {
      setQuestions([{ question: "", options: ["", ""], correctIndex: 0 }]);
    }
  }

  return (
    <section id="course-quiz" className="app-card scroll-mt-40 p-5 md:p-7">
      <h2 className="text-xl font-black text-secondary">الاختبار النهائي</h2>
      <p className="mt-1 text-sm leading-7 text-muted">
        أنشئ اختباراً اختيارياً متعدد الإجابات. درجة النجاح المعتمدة هي{" "}
        <span className="font-bold tabular-nums text-secondary">70%</span>،
        وللطالب ثلاث محاولات يومياً.
      </p>

      {lessons.length === 0 ? (
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-900">
          أضف درساً واحداً على الأقل قبل إنشاء الاختبار.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-bold text-secondary">
              <span>عنوان الاختبار</span>
              <input
                value={quizTitle}
                onChange={(event) => setQuizTitle(event.target.value)}
                required
                placeholder="مثال: الاختبار النهائي للدورة…"
                className="app-input mt-2 text-base"
              />
            </label>
            <label className="text-sm font-bold text-secondary">
              <span>الدرس المرتبط</span>
              <select
                value={effectiveLessonId}
                onChange={(event) => setQuizLessonId(event.target.value)}
                className="app-input mt-2 text-base"
              >
                {lessons.map((lesson) => (
                  <option key={lesson.id} value={lesson.id}>
                    {lesson.sectionTitle} — {lesson.title}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {questions.map((question, questionIndex) => (
            <fieldset
              key={questionIndex}
              className="rounded-xl border border-border bg-background p-4 sm:p-5"
            >
              <legend className="px-2 text-sm font-black tabular-nums text-secondary">
                السؤال {questionIndex + 1}
              </legend>

              <label className="block text-sm font-bold text-secondary">
                <span>نص السؤال</span>
                <textarea
                  value={question.question}
                  onChange={(event) =>
                    updateQuestion(questionIndex, {
                      question: event.target.value,
                    })
                  }
                  required
                  rows={2}
                  placeholder="اكتب نص السؤال بوضوح…"
                  className="app-input mt-1.5 py-2.5 text-base"
                />
              </label>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {question.options.map((option, optionIndex) => (
                  <div key={optionIndex} className="flex items-end gap-2.5 text-sm">
                    <input
                      type="radio"
                      name={`correct-${questionIndex}`}
                      checked={question.correctIndex === optionIndex}
                      onChange={() =>
                        updateQuestion(questionIndex, {
                          correctIndex: optionIndex,
                        })
                      }
                      aria-label={`تحديد الخيار ${optionIndex + 1} إجابة صحيحة للسؤال ${questionIndex + 1}`}
                      className="mb-3.5 h-4 w-4 shrink-0 accent-secondary"
                    />
                    <label className="flex-1 text-xs font-bold tabular-nums text-secondary">
                      <span>الخيار {optionIndex + 1}</span>
                      <input
                        value={option}
                        onChange={(event) =>
                          updateOption(questionIndex, optionIndex, event.target.value)
                        }
                        required
                        placeholder={`نص الخيار ${optionIndex + 1}…`}
                        className="app-input mt-1 text-base"
                      />
                    </label>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    updateQuestion(questionIndex, {
                      options: [...question.options, ""],
                    })
                  }
                  className="app-button app-button-outline min-h-11 text-xs"
                >
                  <PlusIcon className="h-3.5 w-3.5" />
                  إضافة خيار
                </button>
                {questions.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setQuestions((current) =>
                        current.filter((_, index) => index !== questionIndex),
                      )
                    }
                    className="app-button app-button-danger min-h-11 text-xs"
                  >
                    حذف السؤال
                  </button>
                )}
              </div>
            </fieldset>
          ))}

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                setQuestions((current) => [
                  ...current,
                  { question: "", options: ["", ""], correctIndex: 0 },
                ])
              }
              className="app-button app-button-outline min-h-11 text-sm"
            >
              <PlusIcon className="h-4 w-4" />
              إضافة سؤال
            </button>
            <button
              type="submit"
              disabled={busy}
              className="app-button app-button-primary min-h-11 px-6 text-sm disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy && <SpinnerIcon className="h-4 w-4 animate-spin" />}
              <span>حفظ الاختبار</span>
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
