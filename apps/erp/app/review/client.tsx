"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { SpinnerIcon } from "@/components/icons";
import { OperationError } from "../operation-feedback";

type RetryAction = "publish" | "reject";

export function ReviewActions({ courseId }: { courseId: string }) {
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [busyAction, setBusyAction] = useState<RetryAction | null>(null);
  const [rejecting, setRejecting] = useState(false);
  const [notes, setNotes] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [retryAction, setRetryAction] = useState<RetryAction>("publish");

  const busy = busyAction !== null;
  const textareaId = `review-notes-${courseId}`;
  const errorId = `${textareaId}-error`;
  const hintId = `${textareaId}-hint`;

  async function send(action: RetryAction) {
    if (
      action === "publish" &&
      !window.confirm(
        "نشر الدورة سيجعلها متاحة للجمهور فورًا. هل أنت متأكد؟",
      )
    ) {
      return;
    }

    const trimmedNotes = notes.trim();
    if (action === "reject" && !trimmedNotes) {
      setRetryAction("reject");
      setFieldError("ملاحظات الرفض مطلوبة — تصل للمدرب.");
      setError(null);
      textareaRef.current?.focus();
      return;
    }

    setBusyAction(action);
    setFieldError(null);
    setError(null);
    setRetryAction(action);
    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          action === "publish"
            ? { courseId }
            : { courseId, notes: trimmedNotes },
        ),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as {
          message?: string;
        } | null;
        setError(
          body?.message ??
            (action === "publish" ? "تعذر نشر الدورة." : "تعذر رفض الدورة."),
        );
        return;
      }
      router.refresh();
    } catch {
      setError("تعذر الاتصال بالخدمة. تحقق من الشبكة ثم أعد المحاولة.");
    } finally {
      setBusyAction(null);
    }
  }

  return (
    <div className="w-full shrink-0 space-y-2 lg:max-w-sm">
      {rejecting ? (
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            void send("reject");
          }}
          className="space-y-2.5"
        >
          <label
            htmlFor={textareaId}
            className="block text-sm font-bold text-secondary"
          >
            ملاحظات الرفض
          </label>
          <textarea
            ref={textareaRef}
            id={textareaId}
            value={notes}
            onChange={(event) => {
              setNotes(event.target.value);
              if (fieldError && event.target.value.trim()) setFieldError(null);
            }}
            onKeyDown={(event) => {
              if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
                event.preventDefault();
                void send("reject");
              }
            }}
            placeholder="اذكر التعديلات المطلوبة لتظهر للمدرب…"
            rows={3}
            aria-invalid={Boolean(fieldError)}
            aria-describedby={fieldError ? `${errorId} ${hintId}` : hintId}
            className="app-input min-h-24 text-base"
          />
          <p id={hintId} className="text-xs text-muted">
            مطلوبة، وستظهر للمدرب. يمكنك الإرسال بـ Ctrl/Cmd + Enter.
          </p>
          <div aria-live="polite">
            {fieldError && (
              <p id={errorId} className="text-xs font-bold text-danger">
                {fieldError}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="submit"
              disabled={busy}
              aria-busy={busyAction === "reject"}
              className="app-button app-button-danger min-h-11 flex-1 disabled:opacity-60"
            >
              {busyAction === "reject" && (
                <SpinnerIcon className="h-4 w-4 animate-spin" />
              )}
              <span>رفض وإعادة للمدرب</span>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setRejecting(false);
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
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => void send("publish")}
            disabled={busy}
            aria-busy={busyAction === "publish"}
            className="app-button app-button-success min-h-11 flex-1 disabled:opacity-60"
          >
            {busyAction === "publish" && (
              <SpinnerIcon className="h-4 w-4 animate-spin" />
            )}
            <span>نشر الدورة</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setRejecting(true);
              setError(null);
              setFieldError(null);
              window.requestAnimationFrame(() => textareaRef.current?.focus());
            }}
            disabled={busy}
            className="app-button app-button-danger-outline min-h-11 disabled:opacity-60"
          >
            رفض
          </button>
        </div>
      )}
      <OperationError
        message={error}
        busy={busy}
        onRetry={() => void send(retryAction)}
      />
    </div>
  );
}
