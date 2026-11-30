"use client";

import { useEffect, useRef } from "react";
import { AlertTriangleIcon, SpinnerIcon } from "@/components/icons";

export function OperationError({
  message,
  onRetry,
  busy = false,
}: {
  message: string | null;
  onRetry: () => void;
  busy?: boolean;
}) {
  const retryRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (message) retryRef.current?.focus();
  }, [message]);

  if (!message) return null;

  return (
    <div className="operation-error" role="alert" aria-live="assertive">
      <div className="flex items-start gap-2">
        <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
        <p className="font-semibold">{message}</p>
      </div>
      <button
        ref={retryRef}
        type="button"
        onClick={onRetry}
        disabled={busy}
        className="app-button app-button-outline mt-2.5 min-h-11"
      >
        {busy && <SpinnerIcon className="h-4 w-4" />}
        <span>إعادة المحاولة</span>
      </button>
    </div>
  );
}
