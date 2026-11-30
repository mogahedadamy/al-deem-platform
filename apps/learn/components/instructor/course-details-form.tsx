"use client";

import { SpinnerIcon } from "@/components/icons";

export type InstructorEditableCourse = {
  id: string;
  title: string;
  summary: string;
  description: string;
  status: string;
  level: string;
  priceAmount: number;
  durationHours: number;
  coverImageUrl: string | null;
  hasLiveSessions: boolean;
  reviewNotes?: string | null;
};

type Props = {
  course: InstructorEditableCourse;
  editable: boolean;
  busy: boolean;
  onSave: (payload: Record<string, unknown>) => Promise<void>;
};

export function CourseDetailsForm({ course, editable, busy, onSave }: Props) {
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const coverImageUrl = String(data.get("coverImageUrl") ?? "").trim();

    await onSave({
      title: String(data.get("title") ?? "").trim(),
      summary: String(data.get("summary") ?? "").trim(),
      description: String(data.get("description") ?? "").trim(),
      level: String(data.get("level") ?? "beginner"),
      priceAmount: Number(data.get("priceAmount") ?? 0),
      durationHours: Number(data.get("durationHours") ?? 0),
      coverImageUrl: coverImageUrl || null,
      hasLiveSessions: data.get("hasLiveSessions") === "on",
    });
  }

  return (
    <form
      id="course-details"
      onSubmit={handleSubmit}
      className="app-card scroll-mt-40 p-5 md:p-7"
    >
      <h2 className="text-xl font-black text-secondary">معلومات الدورة</h2>
      <p className="mt-1 text-sm text-muted">
        تظهر هذه البيانات للطلاب في صفحة تفاصيل البرنامج والكتالوج العام.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-bold text-secondary sm:col-span-2">
          <span>العنوان</span>
          <input
            name="title"
            defaultValue={course.title}
            required
            disabled={!editable}
            placeholder="مثال: إدارة المشاريع الاحترافية…"
            className="app-input mt-2 text-base disabled:cursor-not-allowed disabled:bg-surface-soft disabled:opacity-70"
          />
        </label>

        <label className="text-sm font-bold text-secondary sm:col-span-2">
          <span>الملخص</span>
          <textarea
            name="summary"
            defaultValue={course.summary}
            rows={2}
            disabled={!editable}
            placeholder="ملخص موجز لأهداف الدورة في سطرين…"
            className="app-input mt-2 py-3 text-base disabled:cursor-not-allowed disabled:bg-surface-soft disabled:opacity-70"
          />
        </label>

        <label className="text-sm font-bold text-secondary sm:col-span-2">
          <span>الوصف</span>
          <textarea
            name="description"
            defaultValue={course.description}
            rows={4}
            disabled={!editable}
            placeholder="اشرح مخرجات التعلم والفئة المستهدفة ومتطلبات الالتحاق…"
            className="app-input mt-2 py-3 text-base disabled:cursor-not-allowed disabled:bg-surface-soft disabled:opacity-70"
          />
        </label>

        <label className="text-sm font-bold text-secondary">
          <span>المستوى</span>
          <select
            name="level"
            defaultValue={course.level}
            disabled={!editable}
            className="app-input mt-2 text-base disabled:cursor-not-allowed disabled:bg-surface-soft disabled:opacity-70"
          >
            <option value="beginner">مبتدئ</option>
            <option value="intermediate">متوسط</option>
            <option value="advanced">متقدم</option>
          </select>
        </label>

        <label className="text-sm font-bold text-secondary">
          <span>السعر (ج.س)</span>
          <input
            name="priceAmount"
            type="number"
            min="0"
            defaultValue={course.priceAmount}
            disabled={!editable}
            className="app-input mt-2 text-base tabular-nums disabled:cursor-not-allowed disabled:bg-surface-soft disabled:opacity-70"
          />
        </label>

        <label className="text-sm font-bold text-secondary">
          <span>المدة بالساعات</span>
          <input
            name="durationHours"
            type="number"
            min="1"
            defaultValue={course.durationHours}
            disabled={!editable}
            className="app-input mt-2 text-base tabular-nums disabled:cursor-not-allowed disabled:bg-surface-soft disabled:opacity-70"
          />
        </label>

        <label className="text-sm font-bold text-secondary">
          <span>رابط الغلاف</span>
          <input
            name="coverImageUrl"
            type="url"
            inputMode="url"
            dir="ltr"
            spellCheck={false}
            translate="no"
            defaultValue={course.coverImageUrl ?? ""}
            disabled={!editable}
            placeholder="https://cdn.example.com/cover.webp…"
            className="app-input mt-2 text-base disabled:cursor-not-allowed disabled:bg-surface-soft disabled:opacity-70"
          />
        </label>
      </div>

      <label className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-3 text-sm font-bold text-secondary">
        <input
          name="hasLiveSessions"
          type="checkbox"
          defaultChecked={course.hasLiveSessions}
          disabled={!editable}
          className="h-5 w-5 accent-secondary disabled:cursor-not-allowed"
        />
        <span>تتضمن حصصًا مباشرة</span>
      </label>

      {editable && (
        <div className="mt-5">
          <button
            type="submit"
            disabled={busy}
            className="app-button app-button-primary min-h-11 px-6 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy && <SpinnerIcon className="h-4 w-4 animate-spin" />}
            <span>حفظ المعلومات</span>
          </button>
        </div>
      )}
    </form>
  );
}
