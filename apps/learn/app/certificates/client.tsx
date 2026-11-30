// طلب النسخة الورقية — عبر proxy.
"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircleIcon, SpinnerIcon } from "@/components/icons";

type FieldErrors = {
  address?: string;
  phone?: string;
};

export function RequestPaperForm({ certificateId }: { certificateId: string }) {
  const router = useRouter();
  const addressRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedAddress = address.trim();
    const trimmedPhone = phone.trim();
    const nextErrors: FieldErrors = {};

    if (!trimmedAddress) {
      nextErrors.address = "أدخل عنوان التسليم الكامل.";
    }
    if (!trimmedPhone) {
      nextErrors.phone = "أدخل رقم هاتف صالح للتواصل.";
    }

    if (nextErrors.address || nextErrors.phone) {
      setFieldErrors(nextErrors);
      setError(null);
      if (nextErrors.address) addressRef.current?.focus();
      else if (nextErrors.phone) phoneRef.current?.focus();
      return;
    }

    setBusy(true);
    setError(null);
    setFieldErrors({});
    const res = await fetch("/api/certificates/paper", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        certificateId,
        deliveryAddress: trimmedAddress,
        deliveryPhone: trimmedPhone,
      }),
    }).catch(() => null);
    setBusy(false);

    if (res?.ok) {
      setDone(true);
      setOpen(false);
      router.refresh();
    } else {
      const body = res ? await res.json().catch(() => null) : null;
      setError(body?.message ?? "تعذر إرسال الطلب. حاول مرة أخرى.");
    }
  }

  if (done) {
    return (
      <div
        className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm font-semibold text-emerald-800"
        role="status"
        aria-live="polite"
      >
        <CheckCircleIcon className="h-4 w-4 shrink-0" />
        <span>طُلبت النسخة الورقية — سيتم تسليمها للعنوان المحدد.</span>
      </div>
    );
  }

  return (
    <div className="mt-4 border-t border-border pt-4">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="app-button app-button-outline min-h-11 text-sm"
          aria-expanded={open}
        >
          اطلب نسخة ورقية رسمية
        </button>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-3.5">
          <label className="block text-sm font-bold text-secondary">
            <span>عنوان التسليم الكامل</span>
            <input
              ref={addressRef}
              type="text"
              value={address}
              onChange={(event) => {
                setAddress(event.target.value);
                if (fieldErrors.address) {
                  setFieldErrors((prev) => ({ ...prev, address: undefined }));
                }
              }}
              placeholder="مثال: الخرطوم، الرياض، شارع المشتل…"
              autoComplete="street-address"
              aria-invalid={Boolean(fieldErrors.address)}
              className="app-input mt-1.5 text-base"
            />
            {fieldErrors.address && (
              <span className="mt-1 block text-xs font-semibold text-danger" role="alert">
                {fieldErrors.address}
              </span>
            )}
          </label>

          <label className="block text-sm font-bold text-secondary">
            <span>رقم الهاتف</span>
            <input
              ref={phoneRef}
              type="tel"
              dir="ltr"
              spellCheck={false}
              value={phone}
              onChange={(event) => {
                setPhone(event.target.value);
                if (fieldErrors.phone) {
                  setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                }
              }}
              placeholder="مثال: +249 91 234 5678…"
              autoComplete="tel"
              aria-invalid={Boolean(fieldErrors.phone)}
              className="app-input mt-1.5 text-base tabular-nums"
            />
            {fieldErrors.phone && (
              <span className="mt-1 block text-xs font-semibold text-danger" role="alert">
                {fieldErrors.phone}
              </span>
            )}
          </label>

          <div aria-live="polite">
            {error && (
              <p
                className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-danger"
                role="alert"
              >
                {error}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="submit"
              disabled={busy}
              className="app-button app-button-primary min-h-11 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy && <SpinnerIcon className="h-4 w-4 animate-spin" />}
              <span>إرسال الطلب</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setFieldErrors({});
                setError(null);
              }}
              className="app-button app-button-outline min-h-11"
            >
              إلغاء
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
