// إجراءات الاستفسار — تقدم الحالة + ملاحظة (client component).
"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon, SpinnerIcon } from "@/components/icons";
import { OperationError } from "../operation-feedback";

type Option = { value: string; label: string };

export function LeadActions({
  leadId,
  options,
}: {
  leadId: string;
  options: Option[];
}) {
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [busyStatus, setBusyStatus] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [showNote, setShowNote] = useState(false);
  const [pendingStatus, setPendingStatus] = useState<string | null>(null);
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [retryStatus, setRetryStatus] = useState<string | null>(null);

  const busy = busyStatus !== null;
  const textareaId = `lead-note-${leadId}`;
  const errorId = `${textareaId}-error`;

  async function advance(status: string, confirmed = false) {
    if (!confirmed && (status === "lost" || status === "converted")) {
      setPendingStatus(status);
      setShowNote(true);
      setFieldError(null);
      setError(null);
      window.requestAnimationFrame(() => textareaRef.current?.focus());
      return;
    }

    const trimmedNote = note.trim();
    if (confirmed && !trimmedNote) {
      setFieldError("أدخل سبب الإغلاق أو ملاحظة التحويل أولًا.");
      textareaRef.current?.focus();
      return;
    }

    setBusyStatus(status);
    setFieldError(null);
    setError(null);
    setRetryStatus(status);
    try {
      const res = await fetch("/api/leads/advance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leadId, status, notes: trimmedNote }),
      });
      if (!res.ok) {
        const d = (await res.json().catch(() => ({}))) as { message?: string };
        setError(d.message ?? "تعذر تحديث الاستفسار.");
        return;
      }
      setShowNote(false);
      setPendingStatus(null);
      setNote("");
      router.refresh();
    } catch {
      setError("تعذر الاتصال بالخدمة. تحقق من الشبكة ثم أعد المحاولة.");
    } finally {
      setBusyStatus(null);
    }
  }

  if (options.length === 0) return null;

  return (
    <div className="w-full shrink-0 space-y-2 lg:w-64">
      {showNote ? (
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (pendingStatus) void advance(pendingStatus, true);
          }}
          className="space-y-2.5"
        >
          <label
            htmlFor={textareaId}
            className="block text-sm font-bold text-secondary"
          >
            ملاحظة الإغلاق أو التحويل
          </label>
          <textarea
            ref={textareaRef}
            id={textareaId}
            value={note}
            onChange={(e) => {
              setNote(e.target.value);
              if (fieldError && e.target.value.trim()) setFieldError(null);
            }}
            onKeyDown={(event) => {
              if (
                (event.ctrlKey || event.metaKey) &&
                event.key === "Enter" &&
                pendingStatus
              ) {
                event.preventDefault();
                void advance(pendingStatus, true);
              }
            }}
            placeholder="سبب الإغلاق أو ملاحظة التحويل…"
            rows={3}
            aria-invalid={Boolean(fieldError)}
            aria-describedby={fieldError ? errorId : undefined}
            className="app-input min-h-24 text-base"
          />
          <div aria-live="polite">
            {fieldError && (
              <p id={errorId} className="text-xs font-bold text-danger">
                {fieldError}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={busy}
              aria-busy={busy}
              className="app-button app-button-primary min-h-11 flex-1 disabled:opacity-60"
            >
              {busy && <SpinnerIcon className="h-4 w-4 animate-spin" />}
              <span>تأكيد</span>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setShowNote(false);
                setPendingStatus(null);
                setFieldError(null);
                setError(null);
              }}
              className="app-button app-button-outline min-h-11"
            >
              إلغاء
            </button>
          </div>
        </form>
      ) : (
        <div className="flex flex-wrap gap-2">
          {options.map((o) => {
            const isUpdating = busyStatus === o.value;
            const variant =
              o.value === "lost"
                ? "app-button-outline text-muted"
                : o.value === "converted"
                  ? "app-button-success"
                  : "app-button-primary";
            return (
              <button
                key={o.value}
                type="button"
                onClick={() => void advance(o.value)}
                disabled={busy}
                aria-busy={isUpdating}
                className={`app-button min-h-11 text-xs disabled:opacity-60 ${variant}`}
              >
                {isUpdating ? (
                  <SpinnerIcon className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <ArrowLeftIcon className="h-3.5 w-3.5" />
                )}
                <span>{o.label}</span>
              </button>
            );
          })}
        </div>
      )}
      <OperationError
        message={error}
        busy={busy}
        onRetry={() => retryStatus && void advance(retryStatus, true)}
      />
    </div>
  );
}
