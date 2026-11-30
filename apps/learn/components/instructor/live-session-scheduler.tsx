"use client";

import { RadioIcon, SpinnerIcon } from "@/components/icons";

type Props = {
  courseId: string;
  busy: boolean;
  onSchedule: (payload: Record<string, unknown>) => Promise<void>;
};

export function LiveSessionScheduler({ courseId, busy, onSchedule }: Props) {
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    await onSchedule({
      courseId,
      title: String(data.get("title") ?? "").trim(),
      startsAt: new Date(String(data.get("startsAt"))).toISOString(),
      durationMin: Number(data.get("durationMin") ?? 60),
      joinWindowMin: 10,
      timezone: "Africa/Khartoum",
    });
    form.reset();
  }

  return (
    <form
      id="course-session"
      onSubmit={handleSubmit}
      className="app-card scroll-mt-40 p-5 md:p-7"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-soft text-secondary">
          <RadioIcon className="h-4 w-4" />
        </span>
        <h2 className="text-xl font-black text-secondary">جدولة حصة مباشرة</h2>
      </div>
      <p className="mt-1.5 text-sm text-muted">
        ينشئ النظام اجتماع Zoom مركزياً ويربطه بالدورة تلقائياً بتوقيت الخرطوم.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <label className="text-sm font-bold text-secondary">
          <span>عنوان الحصة</span>
          <input
            name="title"
            required
            placeholder="مثال: جلسة تطبيق عملي ومناقشة…"
            className="app-input mt-1.5 text-base"
          />
        </label>
        <label className="text-sm font-bold text-secondary">
          <span>موعد البداية</span>
          <input
            name="startsAt"
            required
            type="datetime-local"
            className="app-input mt-1.5 text-base tabular-nums"
          />
        </label>
        <label className="text-sm font-bold text-secondary">
          <span>المدة بالدقائق</span>
          <input
            name="durationMin"
            required
            type="number"
            min="5"
            max="480"
            defaultValue="60"
            className="app-input mt-1.5 text-base tabular-nums"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={busy}
        className="app-button app-button-primary mt-5 min-h-11 px-6 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy && <SpinnerIcon className="h-4 w-4 animate-spin" />}
        <span>جدولة الحصة</span>
      </button>
    </form>
  );
}
