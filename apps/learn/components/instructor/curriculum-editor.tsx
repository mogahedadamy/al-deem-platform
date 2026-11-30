"use client";

import { useState } from "react";
import {
  ExternalLinkIcon,
  FileTextIcon,
  PlayIcon,
  PlusIcon,
  SpinnerIcon,
} from "@/components/icons";

export type InstructorLesson = {
  id: string;
  title: string;
  type: string;
  position: number;
  isFreePreview: boolean;
  content?: string | null;
  videoUrl?: string | null;
};

export type InstructorSection = {
  id: string;
  title: string;
  position: number;
  lessons: InstructorLesson[];
};

export type InstructorOutline = {
  sections: InstructorSection[];
};

const LESSON_TYPE_LABEL: Record<string, string> = {
  text: "نصي",
  video: "فيديو",
  assignment: "واجب",
};

type Props = {
  courseId: string;
  outline: InstructorOutline;
  editable: boolean;
  busy: boolean;
  onError: (message: string) => void;
  onAddSection: (title: string, position: number) => Promise<void>;
  onUpdateSection: (sectionId: string, title: string) => Promise<void>;
  onDeleteSection: (sectionId: string) => Promise<void>;
  onAddLesson: (sectionId: string, payload: Record<string, unknown>) => Promise<void>;
  onUpdateLesson: (lessonId: string, payload: Record<string, unknown>) => Promise<void>;
  onDeleteLesson: (lessonId: string) => Promise<void>;
};

export function CurriculumEditor({
  courseId,
  outline,
  editable,
  busy,
  onError,
  onAddSection,
  onUpdateSection,
  onDeleteSection,
  onAddLesson,
  onUpdateLesson,
  onDeleteLesson,
}: Props) {
  const [editingSectionId, setEditingSectionId] = useState<string | null>(null);
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);

  async function handleAddSection(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const title = String(data.get("title") ?? "").trim();
    if (!title) return;
    await onAddSection(title, outline.sections.length + 1);
    form.reset();
  }

  async function handleUpdateSection(
    event: React.FormEvent<HTMLFormElement>,
    sectionId: string,
  ) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = String(data.get("title") ?? "").trim();
    if (!title) return;
    await onUpdateSection(sectionId, title);
    setEditingSectionId(null);
  }

  async function handleAddLesson(
    event: React.FormEvent<HTMLFormElement>,
    sectionId: string,
    count: number,
  ) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const type = String(data.get("type") ?? "text");
    const videoUrl = type === "video" ? String(data.get("videoUrl") ?? "").trim() : "";
    if (type === "video" && !videoUrl.startsWith("https://")) {
      onError("رابط فيديو CDN يجب أن يبدأ بـ https://");
      return;
    }
    await onAddLesson(sectionId, {
      courseId,
      title: String(data.get("title") ?? "").trim(),
      type,
      content: String(data.get("content") ?? "").trim() || null,
      videoUrl: type === "video" ? videoUrl : null,
      position: count + 1,
      isFreePreview: data.get("isFreePreview") === "on",
    });
    form.reset();
  }

  async function handleUpdateLesson(
    event: React.FormEvent<HTMLFormElement>,
    lessonId: string,
    position: number,
  ) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const type = String(data.get("type") ?? "text");
    const videoUrl = type === "video" ? String(data.get("videoUrl") ?? "").trim() : "";
    if (type === "video" && !videoUrl.startsWith("https://")) {
      onError("رابط فيديو CDN يجب أن يبدأ بـ https://");
      return;
    }
    await onUpdateLesson(lessonId, {
      title: String(data.get("title") ?? "").trim(),
      type,
      content: String(data.get("content") ?? "").trim(),
      videoUrl,
      position,
      isFreePreview: data.get("isFreePreview") === "on",
    });
    setEditingLessonId(null);
  }

  return (
    <section id="curriculum" className="app-card scroll-mt-40 p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-black text-secondary">المنهج والدروس</h2>
          <p className="mt-1 text-sm text-muted">
            رتّب أقسام الدورة وأضف الدروس النصية أو روابط الفيديو الآمنة من CDN.
          </p>
        </div>
        <span className="app-badge tabular-nums">
          {outline.sections.length} أقسام
        </span>
      </div>

      <div className="mt-5 space-y-5">
        {outline.sections.map((section) => (
          <article
            key={section.id}
            className="rounded-xl border border-border bg-background p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-secondary text-xs font-bold tabular-nums text-white">
                  {section.position}
                </span>
                <h3 className="font-black text-secondary">{section.title}</h3>
              </div>

              {editable && (
                <div className="flex shrink-0 items-center gap-2 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() =>
                      setEditingSectionId(
                        editingSectionId === section.id ? null : section.id,
                      )
                    }
                    className="inline-flex min-h-11 items-center px-2 text-primary-dark underline underline-offset-4"
                  >
                    تعديل القسم
                  </button>
                  <button
                    type="button"
                    onClick={() => void onDeleteSection(section.id)}
                    className="inline-flex min-h-11 items-center px-2 text-danger underline underline-offset-4"
                  >
                    حذف
                  </button>
                </div>
              )}
            </div>

            {editable && editingSectionId === section.id && (
              <form
                onSubmit={(event) => void handleUpdateSection(event, section.id)}
                className="mt-3 flex flex-col gap-2.5 rounded-xl border border-primary/30 bg-primary-light/30 p-3 sm:flex-row sm:items-end"
              >
                <label className="flex-1 text-xs font-bold text-secondary">
                  <span>عنوان القسم</span>
                  <input
                    name="title"
                    defaultValue={section.title}
                    required
                    className="app-input mt-1 text-base"
                  />
                </label>
                <button
                  type="submit"
                  disabled={busy}
                  className="app-button app-button-primary min-h-11 text-xs disabled:opacity-60"
                >
                  {busy && <SpinnerIcon className="h-3.5 w-3.5 animate-spin" />}
                  <span>حفظ</span>
                </button>
              </form>
            )}

            {section.lessons.length > 0 ? (
              <ol className="mt-4 space-y-2.5">
                {section.lessons.map((lesson) => (
                  <li
                    key={lesson.id}
                    className="rounded-xl border border-border bg-surface px-4 py-3 text-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="flex min-w-0 items-center gap-2 font-semibold text-secondary">
                        {lesson.type === "video" ? (
                          <PlayIcon className="h-4 w-4 shrink-0 text-primary-dark" />
                        ) : (
                          <FileTextIcon className="h-4 w-4 shrink-0 text-muted" />
                        )}
                        <span className="tabular-nums text-muted">
                          {lesson.position}.
                        </span>
                        <span className="truncate">{lesson.title}</span>
                      </span>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-surface-soft px-2 py-0.5 text-xs font-semibold text-muted">
                          {LESSON_TYPE_LABEL[lesson.type] ?? lesson.type}
                          {lesson.isFreePreview ? " · معاينة" : ""}
                        </span>
                        {editable && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                setEditingLessonId(
                                  editingLessonId === lesson.id ? null : lesson.id,
                                )
                              }
                              className="inline-flex min-h-11 items-center px-2 text-xs font-bold text-primary-dark underline underline-offset-4"
                            >
                              تعديل
                            </button>
                            <button
                              type="button"
                              onClick={() => void onDeleteLesson(lesson.id)}
                              className="inline-flex min-h-11 items-center px-2 text-xs font-bold text-danger underline underline-offset-4"
                            >
                              حذف
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    {editable && editingLessonId === lesson.id && (
                      <form
                        onSubmit={(event) =>
                          void handleUpdateLesson(event, lesson.id, lesson.position)
                        }
                        className="mt-3 grid gap-3 border-t border-border pt-3.5 sm:grid-cols-2"
                      >
                        <label className="text-sm font-bold text-secondary">
                          <span>عنوان الدرس</span>
                          <input
                            name="title"
                            defaultValue={lesson.title}
                            required
                            className="app-input mt-1.5 text-base"
                          />
                        </label>
                        <label className="text-sm font-bold text-secondary">
                          <span>نوع الدرس</span>
                          <select
                            name="type"
                            defaultValue={lesson.type}
                            className="app-input mt-1.5 text-base"
                          >
                            <option value="text">نص</option>
                            <option value="video">فيديو</option>
                            <option value="assignment">واجب</option>
                          </select>
                        </label>
                        <label className="text-sm font-bold text-secondary sm:col-span-2">
                          <span>المحتوى النصي</span>
                          <textarea
                            name="content"
                            defaultValue={lesson.content ?? ""}
                            rows={3}
                            placeholder="نص الدرس أو الملاحظات المرفقة…"
                            className="app-input mt-1.5 py-2.5 text-base"
                          />
                        </label>
                        <label className="text-sm font-bold text-secondary sm:col-span-2">
                          <span>رابط فيديو CDN الآمن</span>
                          <input
                            name="videoUrl"
                            type="url"
                            inputMode="url"
                            dir="ltr"
                            spellCheck={false}
                            translate="no"
                            defaultValue={lesson.videoUrl ?? ""}
                            placeholder="https://cdn.example.com/video.mp4…"
                            className="app-input mt-1.5 text-base"
                          />
                          <span className="mt-1 block text-xs font-normal leading-6 text-muted">
                            يجب أن يكون رابط HTTPS مباشرًا. اختبره قبل حفظ الدرس.
                          </span>
                          {lesson.videoUrl && (
                            <a
                              href={lesson.videoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-1 inline-flex min-h-11 items-center gap-1.5 font-bold text-primary-dark underline underline-offset-4"
                            >
                              اختبار رابط CDN
                              <ExternalLinkIcon className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </label>
                        <label className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-sm font-semibold text-secondary">
                          <input
                            name="isFreePreview"
                            type="checkbox"
                            defaultChecked={lesson.isFreePreview}
                            className="h-4 w-4 accent-secondary"
                          />
                          <span>معاينة مجانية</span>
                        </label>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="submit"
                            disabled={busy}
                            className="app-button app-button-primary min-h-11 text-xs disabled:opacity-60"
                          >
                            {busy && <SpinnerIcon className="h-3.5 w-3.5 animate-spin" />}
                            <span>حفظ الدرس</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingLessonId(null)}
                            className="app-button app-button-outline min-h-11 text-xs"
                          >
                            إلغاء
                          </button>
                        </div>
                      </form>
                    )}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-3 text-sm text-muted">لا دروس في هذا القسم بعد.</p>
            )}

            {editable && (
              <form
                onSubmit={(event) =>
                  void handleAddLesson(event, section.id, section.lessons.length)
                }
                className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-2"
              >
                <label className="text-sm font-bold text-secondary">
                  <span>عنوان درس جديد</span>
                  <input
                    name="title"
                    required
                    placeholder="مثال: مقدمة في تحليل المتطلبات…"
                    className="app-input mt-1.5 text-base"
                  />
                </label>
                <label className="text-sm font-bold text-secondary">
                  <span>نوع الدرس</span>
                  <select name="type" className="app-input mt-1.5 text-base">
                    <option value="text">نص</option>
                    <option value="video">فيديو</option>
                    <option value="assignment">واجب</option>
                  </select>
                </label>
                <label className="text-sm font-bold text-secondary sm:col-span-2">
                  <span>المحتوى النصي</span>
                  <textarea
                    name="content"
                    rows={2}
                    placeholder="أضف نص الدرس أو التعليمات…"
                    className="app-input mt-1.5 py-2.5 text-base"
                  />
                </label>
                <label className="text-sm font-bold text-secondary sm:col-span-2">
                  <span>رابط فيديو CDN الآمن</span>
                  <input
                    name="videoUrl"
                    type="url"
                    inputMode="url"
                    dir="ltr"
                    spellCheck={false}
                    translate="no"
                    placeholder="https://cdn.example.com/video.mp4…"
                    className="app-input mt-1.5 text-base"
                  />
                  <span className="mt-1 block text-xs font-normal leading-6 text-muted">
                    ألصق رابط HTTPS المباشر من مزود CDN. لا ترفع ملف الفيديو إلى المنصة.
                  </span>
                </label>
                <label className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-sm font-semibold text-secondary">
                  <input
                    name="isFreePreview"
                    type="checkbox"
                    className="h-4 w-4 accent-secondary"
                  />
                  <span>معاينة مجانية</span>
                </label>
                <div className="flex sm:justify-end">
                  <button
                    type="submit"
                    disabled={busy}
                    className="app-button app-button-outline min-h-11 text-sm disabled:opacity-60"
                  >
                    {busy ? (
                      <SpinnerIcon className="h-4 w-4 animate-spin" />
                    ) : (
                      <PlusIcon className="h-4 w-4" />
                    )}
                    <span>إضافة الدرس</span>
                  </button>
                </div>
              </form>
            )}
          </article>
        ))}
      </div>

      {editable && (
        <form
          onSubmit={handleAddSection}
          className="mt-6 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-end"
        >
          <label className="flex-1 text-sm font-bold text-secondary">
            <span>عنوان القسم الجديد</span>
            <input
              name="title"
              required
              placeholder="مثال: الوحدة الأولى — الأساسيات…"
              className="app-input mt-1.5 text-base"
            />
          </label>
          <button
            type="submit"
            disabled={busy}
            className="app-button app-button-primary min-h-11 shrink-0 px-6 text-sm disabled:opacity-60"
          >
            {busy ? (
              <SpinnerIcon className="h-4 w-4 animate-spin" />
            ) : (
              <PlusIcon className="h-4 w-4" />
            )}
            <span>إضافة قسم</span>
          </button>
        </form>
      )}
    </section>
  );
}
