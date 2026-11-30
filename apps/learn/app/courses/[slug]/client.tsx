"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircleIcon, SpinnerIcon } from "@/components/icons";

export function EnrollButton({ courseId }: { courseId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function enroll() {
    setLoading(true);
    setError(null);
    const response = await fetch("/api/enroll", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId }),
    }).catch(() => null);
    setLoading(false);
    if (response?.ok) {
      router.refresh();
    } else {
      const body = response ? await response.json().catch(() => ({})) : {};
      setError((body as { message?: string }).message ?? "تعذر التسجيل — حاول مجددًا");
    }
  }

  return (
    <div className="space-y-2.5">
      <button
        type="button"
        onClick={enroll}
        disabled={loading}
        className="app-button app-button-primary min-h-12 w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading && <SpinnerIcon className="h-4 w-4 animate-spin" />}
        <span>سجّل في الدورة</span>
      </button>
      {error && (
        <p className="text-center text-sm font-medium text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

type PaymentDetails = {
  bankName: string;
  accountName: string;
  accountNumber: string;
  referenceHint: string;
};

export function SubmitPaymentForm({
  enrollmentId,
  details,
}: {
  enrollmentId: string;
  details: PaymentDetails;
}) {
  const router = useRouter();
  const receiptInputRef = useRef<HTMLInputElement>(null);
  const [receipt, setReceipt] = useState<File | null>(null);
  const [bankRef, setBankRef] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!receipt) {
      setError("اختر صورة الإيصال أو ملف PDF قبل الإرسال.");
      receiptInputRef.current?.focus();
      return;
    }
    if (receipt.size > 5 * 1024 * 1024) {
      setError("حجم الإيصال يجب ألا يتجاوز 5MB.");
      receiptInputRef.current?.focus();
      return;
    }

    setLoading(true);
    setError(null);
    const upload = new FormData();
    upload.set("receipt", receipt);
    const uploadResponse = await fetch("/api/enroll/receipt", {
      method: "POST",
      body: upload,
    }).catch(() => null);

    if (!uploadResponse?.ok) {
      const body = uploadResponse ? await uploadResponse.json().catch(() => ({})) : {};
      setLoading(false);
      setError((body as { message?: string }).message ?? "تعذر رفع الإيصال");
      return;
    }

    const uploaded = (await uploadResponse.json()) as { receiptRef: string };
    const response = await fetch("/api/enroll/payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        enrollmentId,
        receiptUrl: uploaded.receiptRef,
        bankReference: bankRef.trim(),
      }),
    }).catch(() => null);
    setLoading(false);

    if (response?.ok) {
      setDone(true);
      router.refresh();
    } else {
      const body = response ? await response.json().catch(() => ({})) : {};
      setError((body as { message?: string }).message ?? "تعذر إرسال الإيصال");
    }
  }

  if (done) {
    return (
      <div
        className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800"
        role="status"
        aria-live="polite"
      >
        <CheckCircleIcon className="h-4 w-4 shrink-0" />
        <span>استلمنا الإيصال — قيد المراجعة من الموظف المالي</span>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="rounded-xl border border-primary/35 bg-primary-light/35 p-4 text-sm text-secondary">
        <p className="font-black">بيانات التحويل البنكي</p>
        <dl className="mt-3 divide-y divide-primary/15 text-xs leading-6 sm:text-sm">
          <div className="flex justify-between gap-4 py-1.5">
            <dt className="text-muted">البنك</dt>
            <dd className="font-bold">{details.bankName}</dd>
          </div>
          <div className="flex justify-between gap-4 py-1.5">
            <dt className="text-muted">اسم الحساب</dt>
            <dd className="font-bold">{details.accountName}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-1.5">
            <dt className="text-muted">رقم الحساب</dt>
            <dd
              dir="ltr"
              translate="no"
              className="font-mono font-black tracking-wide tabular-nums"
            >
              {details.accountNumber}
            </dd>
          </div>
        </dl>
        <p className="mt-3 border-t border-primary/20 pt-2.5 text-xs leading-6 text-muted">
          {details.referenceHint}
        </p>
      </div>

      <label className="block text-sm">
        <span className="font-bold text-secondary">صورة إيصال التحويل</span>
        <input
          ref={receiptInputRef}
          type="file"
          accept="image/png,image/jpeg,application/pdf"
          onChange={(event) => {
            setReceipt(event.target.files?.[0] ?? null);
            setError(null);
          }}
          className="app-input mt-1.5 block min-h-12 text-base file:ml-3 file:rounded-lg file:border-0 file:bg-secondary file:px-3 file:py-2 file:text-xs file:font-bold file:text-white"
          required
        />
        <span className="mt-1 block text-xs text-muted">
          PNG أو JPG أو PDF — بحد أقصى 5MB
        </span>
      </label>

      <label className="block text-sm">
        <span className="font-bold text-secondary">رقم مرجع التحويل (اختياري)</span>
        <input
          dir="ltr"
          type="text"
          spellCheck={false}
          translate="no"
          value={bankRef}
          onChange={(event) => setBankRef(event.target.value)}
          placeholder="مثال: TRF-2026-0041…"
          className="app-input mt-1.5 text-base tabular-nums"
        />
      </label>

      <div aria-live="polite">
        {error && (
          <p
            className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-danger"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="app-button app-button-gold min-h-12 w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading && <SpinnerIcon className="h-4 w-4 animate-spin" />}
        <span>ارفع الإيصال للمراجعة</span>
      </button>
    </form>
  );
}
