"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangleIcon, SpinnerIcon } from "@/components/icons";

export function NewCourseForm({
  categories,
}: {
  categories: { id: string; nameAr: string }[];
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!dirty) return;
    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [dirty]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const form = new FormData(event.currentTarget);
    const coverImageUrl = String(form.get("coverImageUrl") ?? "").trim();

    const payload = {
      title: String(form.get("title") ?? "").trim(),
      summary: String(form.get("summary") ?? "").trim(),
      description: String(form.get("description") ?? "").trim(),
      categoryId: String(form.get("categoryId") ?? ""),
      level: String(form.get("level") ?? "beginner"),
      priceAmount: Number(form.get("priceAmount") ?? 0),
      currency: "SDG",
      durationHours: Number(form.get("durationHours") ?? 0),
      coverImageUrl: coverImageUrl || null,
      hasLiveSessions: form.get("hasLiveSessions") === "on",
    };

    const response = await fetch("/api/instructor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "create", payload }),
    }).catch(() => null);

    setBusy(false);

    if (!response?.ok) {
      const body = response ? await response.json().catch(() => ({})) : {};
      setError((body as { message?: string }).message ?? "تعذر إنشاء الدورة");
      return;
    }

    const course = (await response.json()) as { id: string };
    setDirty(false);
    router.push(`/instructor/courses/${course.id}/edit`);
  }

  return (
    <form
      onSubmit={submit}
      onChange={() => {
        if (!dirty) setDirty(true);
      }}
      className="app-card mt-6 space-y-5 p-5 md:p-8"
    >
      <label className="block text-sm font-bold text-secondary">
        <span>عنوان الدورة</span>
        <input
          name="title"
          required
          minLength={4}
          placeholder="مثال: أساسيات تحليل البيانات المالية…"
          className="app-input mt-2 text-base"
        />
      </label>

      <label className="block text-sm font-bold text-secondary">
        <span>الملخص</span>
        <textarea
          name="summary"
          required
          rows={2}
          placeholder="ملخص واضح ومختصر لما سيكتسبه المتدرب…"
          className="app-input mt-2 py-3 text-base"
        />
      </label>

      <label className="block text-sm font-bold text-secondary">
        <span>الوصف التفصيلي</span>
        <textarea
          name="description"
          required
          rows={5}
          placeholder="فصّل محاور الدورة، الفئة المستهدفة، والمخرجات العملية…"
          className="app-input mt-2 py-3 text-base"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-bold text-secondary">
          <span>الفئة</span>
          <select name="categoryId" required className="app-input mt-2 text-base">
            <option value="">اختر الفئة</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.nameAr}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-bold text-secondary">
          <span>المستوى</span>
          <select name="level" className="app-input mt-2 text-base">
            <option value="beginner">مبتدئ</option>
            <option value="intermediate">متوسط</option>
            <option value="advanced">متقدم</option>
          </select>
        </label>

        <label className="block text-sm font-bold text-secondary">
          <span>السعر بالجنيه السوداني</span>
          <input
            name="priceAmount"
            type="number"
            min="0"
            required
            placeholder="مثال: 50000…"
            className="app-input mt-2 text-base tabular-nums"
          />
        </label>

        <label className="block text-sm font-bold text-secondary">
          <span>المدة بالساعات</span>
          <input
            name="durationHours"
            type="number"
            min="1"
            required
            placeholder="مثال: 12…"
            className="app-input mt-2 text-base tabular-nums"
          />
        </label>
      </div>

      <label className="block text-sm font-bold text-secondary">
        <span>رابط صورة الغلاف (HTTPS)</span>
        <input
          name="coverImageUrl"
          type="url"
          inputMode="url"
          dir="ltr"
          spellCheck={false}
          translate="no"
          placeholder="https://cdn.example.com/course-cover.webp…"
          className="app-input mt-2 text-base"
        />
        <span className="mt-1.5 block text-xs font-normal leading-6 text-muted">
          استخدم رابط HTTPS لصورة محسّنة من شبكة CDN؛ لا تُرفع ملفات الوسائط داخل المنصة.
        </span>
      </label>

      {categories.length === 0 && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900"
        >
          <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <span>
            تعذر تحميل الفئات. حدّث الصفحة قبل إنشاء الدورة حتى تختار فئة صحيحة.
          </span>
        </div>
      )}

      <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 text-sm font-bold text-secondary">
        <input
          name="hasLiveSessions"
          type="checkbox"
          className="h-5 w-5 accent-secondary"
        />
        <span>تتضمن حصصاً مباشرة</span>
      </label>

      <div aria-live="polite">
        {error && (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm font-medium text-danger"
          >
            {error}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={busy}
        className="app-button app-button-primary min-h-12 w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy && <SpinnerIcon className="h-4 w-4 animate-spin" />}
        <span>إنشاء الدورة والمتابعة</span>
      </button>
    </form>
  );
}
