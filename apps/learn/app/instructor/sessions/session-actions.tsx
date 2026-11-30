"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SpinnerIcon } from "@/components/icons";

type Session = { id: string; status: string };

const TRANSITIONS: Record<string, { status: string; label: string }[]> = {
  scheduled: [
    { status: "join_open", label: "فتح الانضمام" },
    { status: "cancelled", label: "إلغاء الحصة" },
  ],
  join_open: [
    { status: "live", label: "بدء الحصة" },
    { status: "cancelled", label: "إلغاء الحصة" },
  ],
  live: [{ status: "ended", label: "إنهاء الحصة" }],
};

export function SessionActions({ session }: { session: Session }) {
  const router = useRouter();
  const [busyStatus, setBusyStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const available = TRANSITIONS[session.status] ?? [];
  if (available.length === 0) return null;

  async function advance(status: string) {
    if (
      status === "cancelled" &&
      !window.confirm("هل تريد إلغاء الحصة؟ سيظهر القرار للطلاب.")
    ) {
      return;
    }
    setBusyStatus(status);
    setError(null);
    const response = await fetch("/api/instructor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "advanceSession",
        sessionId: session.id,
        payload: { status },
      }),
    }).catch(() => null);
    setBusyStatus(null);

    if (!response?.ok) {
      const body = response ? await response.json().catch(() => ({})) : {};
      setError(
        (body as { message?: string }).message ?? "تعذر تحديث حالة الحصة.",
      );
      return;
    }
    router.refresh();
  }

  return (
    <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
      {available.map((item) => {
        const isSpinning = busyStatus === item.status;
        return (
          <button
            key={item.status}
            type="button"
            onClick={() => void advance(item.status)}
            disabled={busyStatus !== null}
            className={
              item.status === "cancelled"
                ? "app-button app-button-danger min-h-11 text-xs disabled:cursor-not-allowed disabled:opacity-60"
                : "app-button app-button-primary min-h-11 text-xs disabled:cursor-not-allowed disabled:opacity-60"
            }
          >
            {isSpinning && <SpinnerIcon className="h-3.5 w-3.5 animate-spin" />}
            <span>{item.label}</span>
          </button>
        );
      })}
      <div className="w-full" aria-live="polite">
        {error && (
          <p role="alert" className="text-xs font-medium text-danger">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
