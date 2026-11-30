"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  LockIcon,
  SpinnerIcon,
} from "@/components/icons";
import {
  CourseDetailsForm,
  type InstructorEditableCourse,
} from "@/components/instructor/course-details-form";
import {
  CurriculumEditor,
  type InstructorOutline,
} from "@/components/instructor/curriculum-editor";
import { QuizBuilder } from "@/components/instructor/quiz-builder";
import { LiveSessionScheduler } from "@/components/instructor/live-session-scheduler";

async function invokeInstructorAction(input: unknown) {
  const response = await fetch("/api/instructor", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error((body as { message?: string }).message ?? "تعذر تنفيذ العملية");
  }
  return body;
}

export function CourseBuilder({
  course,
  outline,
}: {
  course: InstructorEditableCourse;
  outline: InstructorOutline;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const editable = course.status === "draft";
  const lessons = outline.sections.flatMap((section) =>
    section.lessons.map((lesson) => ({
      id: lesson.id,
      title: lesson.title,
      sectionTitle: section.title,
    })),
  );
  const hasLessons = lessons.length > 0;

  async function run(work: () => Promise<unknown>, success: string) {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await work();
      setNotice(success);
      router.refresh();
      return true;
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "تعذر تنفيذ العملية");
      return false;
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="app-card sticky top-16 z-20 bg-surface/95 p-2.5 backdrop-blur md:top-20">
        <nav className="flex gap-2 overflow-x-auto" aria-label="أقسام بناء الدورة">
          <a
            href="#course-details"
            className="app-button app-button-outline min-h-11 shrink-0 text-xs"
          >
            المعلومات
          </a>
          <a
            href="#curriculum"
            className="app-button app-button-outline min-h-11 shrink-0 text-xs"
          >
            المنهج والدروس
          </a>
          {editable && (
            <a
              href="#course-quiz"
              className="app-button app-button-outline min-h-11 shrink-0 text-xs"
            >
              الاختبار
            </a>
          )}
          {editable && (
            <a
              href="#course-submit"
              className="app-button app-button-outline min-h-11 shrink-0 text-xs"
            >
              الإرسال للمراجعة
            </a>
          )}
          {course.status === "published" && course.hasLiveSessions && (
            <a
              href="#course-session"
              className="app-button app-button-outline min-h-11 shrink-0 text-xs"
            >
              الحصص المباشرة
            </a>
          )}
        </nav>

        <div aria-live="polite">
          {error && (
            <p
              role="alert"
              className="mt-2.5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-danger"
            >
              <AlertTriangleIcon className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </p>
          )}
          {notice && (
            <p
              role="status"
              className="mt-2.5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm font-semibold text-emerald-800"
            >
              <CheckCircleIcon className="h-4 w-4 shrink-0" />
              <span>{notice}</span>
            </p>
          )}
        </div>
      </div>

      {!editable && (
        <div className="flex items-center gap-2.5 rounded-xl border border-border bg-surface-soft px-4 py-3.5 text-sm font-semibold text-secondary">
          <LockIcon className="h-4 w-4 shrink-0 text-muted" />
          <span>التعديل متوقف أثناء المراجعة أو بعد النشر.</span>
        </div>
      )}

      <CourseDetailsForm
        course={course}
        editable={editable}
        busy={busy}
        onSave={async (payload) => {
          await run(
            () =>
              invokeInstructorAction({
                action: "update",
                courseId: course.id,
                payload,
              }),
            "تم حفظ معلومات الدورة.",
          );
        }}
      />

      <CurriculumEditor
        courseId={course.id}
        outline={outline}
        editable={editable}
        busy={busy}
        onError={(message) => {
          setNotice(null);
          setError(message);
        }}
        onAddSection={async (title, position) => {
          await run(
            () =>
              invokeInstructorAction({
                action: "section",
                courseId: course.id,
                payload: { title, position },
              }),
            "تمت إضافة القسم.",
          );
        }}
        onUpdateSection={async (sectionId, title) => {
          await run(
            () =>
              invokeInstructorAction({
                action: "updateSection",
                courseId: course.id,
                sectionId,
                payload: { title },
              }),
            "تم حفظ اسم القسم.",
          );
        }}
        onDeleteSection={async (sectionId) => {
          if (!window.confirm("حذف القسم سيحذف دروسه أيضاً. هل تريد المتابعة؟")) {
            return;
          }
          await run(
            () =>
              invokeInstructorAction({
                action: "deleteSection",
                courseId: course.id,
                sectionId,
              }),
            "تم حذف القسم ودروسه.",
          );
        }}
        onAddLesson={async (sectionId, payload) => {
          await run(
            () =>
              invokeInstructorAction({
                action: "lesson",
                sectionId,
                payload,
              }),
            "تمت إضافة الدرس إلى المنهج.",
          );
        }}
        onUpdateLesson={async (lessonId, payload) => {
          await run(
            () =>
              invokeInstructorAction({
                action: "updateLesson",
                lessonId,
                payload,
              }),
            "تم حفظ الدرس ورابط المحتوى.",
          );
        }}
        onDeleteLesson={async (lessonId) => {
          if (!window.confirm("هل تريد حذف هذا الدرس؟")) return;
          await run(
            () =>
              invokeInstructorAction({
                action: "deleteLesson",
                lessonId,
              }),
            "تم حذف الدرس.",
          );
        }}
      />

      {editable && (
        <QuizBuilder
          courseId={course.id}
          lessons={lessons}
          busy={busy}
          onError={(message) => {
            setNotice(null);
            setError(message);
          }}
          onCreateQuiz={(payload) =>
            run(
              () => invokeInstructorAction({ action: "quiz", payload }),
              "تم حفظ الاختبار النهائي.",
            )
          }
        />
      )}

      {editable && (
        <section
          id="course-submit"
          className="app-card scroll-mt-40 border-primary/40 bg-primary-light/30 p-5 sm:p-6"
        >
          <h2 className="text-lg font-black text-secondary">جاهز للمراجعة؟</h2>
          <p className="mt-1.5 text-sm leading-6 text-muted">
            يجب إضافة درس واحد على الأقل قبل الإرسال. بعد الإرسال يتوقف التعديل
            حتى صدور قرار المراجع.
          </p>
          <button
            type="button"
            disabled={busy || !hasLessons}
            onClick={() =>
              void run(
                () =>
                  invokeInstructorAction({
                    action: "submit",
                    courseId: course.id,
                  }),
                "تم إرسال الدورة للمراجعة.",
              )
            }
            className="app-button app-button-gold mt-4 min-h-11 px-6 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy && <SpinnerIcon className="h-4 w-4 animate-spin" />}
            <span>إرسال للمراجعة</span>
          </button>
        </section>
      )}

      {course.status === "published" && course.hasLiveSessions && (
        <LiveSessionScheduler
          courseId={course.id}
          busy={busy}
          onSchedule={async (payload) => {
            await run(
              () => invokeInstructorAction({ action: "schedule", payload }),
              "تمت جدولة الحصة المباشرة.",
            );
          }}
        />
      )}
    </div>
  );
}
