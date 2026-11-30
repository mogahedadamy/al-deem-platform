"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircleIcon, SpinnerIcon } from "@/components/icons";

type Profile = {
  fullName: string;
  email: string;
  phone?: string | null;
  bio?: string | null;
};

export function ProfileForm({ profile }: { profile: Profile }) {
  const fullNameRef = useRef<HTMLInputElement>(null);
  const [saved, setSaved] = useState({
    fullName: profile.fullName,
    phone: profile.phone ?? "",
    bio: profile.bio ?? "",
  });
  const [fullName, setFullName] = useState(profile.fullName);
  const [phone, setPhone] = useState(profile.phone ?? "");
  const [bio, setBio] = useState(profile.bio ?? "");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [nameError, setNameError] = useState<string | null>(null);

  const isDirty =
    fullName !== saved.fullName ||
    phone !== saved.phone ||
    bio !== saved.bio;

  useEffect(() => {
    if (!isDirty) return;
    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedBio = bio.trim();

    if (trimmedName.length < 2) {
      setNameError("الاسم الكامل يجب أن يتكون من حرفين على الأقل.");
      setMessage(null);
      fullNameRef.current?.focus();
      return;
    }

    setBusy(true);
    setMessage(null);
    setError(null);
    setNameError(null);

    const response = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: trimmedName,
        phone: trimmedPhone,
        bio: trimmedBio,
      }),
    }).catch(() => null);

    setBusy(false);

    if (!response?.ok) {
      const body = response ? await response.json().catch(() => ({})) : {};
      setError(
        (body as { message?: string }).message ??
          "تعذر حفظ التغييرات. حاول مرة أخرى.",
      );
      return;
    }

    setFullName(trimmedName);
    setPhone(trimmedPhone);
    setBio(trimmedBio);
    setSaved({ fullName: trimmedName, phone: trimmedPhone, bio: trimmedBio });
    setMessage("تم حفظ بياناتك بنجاح.");
  }

  return (
    <form onSubmit={save} noValidate className="app-card p-5 sm:p-7">
      <h2 className="text-lg font-black text-secondary">البيانات الأساسية</h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-bold text-secondary">
          <span>الاسم الكامل</span>
          <input
            ref={fullNameRef}
            value={fullName}
            onChange={(event) => {
              setFullName(event.target.value);
              if (nameError) setNameError(null);
            }}
            minLength={2}
            maxLength={160}
            required
            autoComplete="name"
            placeholder="مثال: أحمد محمد علي…"
            aria-invalid={Boolean(nameError)}
            className="app-input mt-2 text-base"
          />
          {nameError && (
            <span className="mt-1 block text-xs font-semibold text-danger" role="alert">
              {nameError}
            </span>
          )}
        </label>

        <label className="text-sm font-bold text-secondary">
          <span>البريد الإلكتروني</span>
          <input
            value={profile.email}
            readOnly
            dir="ltr"
            translate="no"
            spellCheck={false}
            className="app-input mt-2 cursor-not-allowed bg-surface-soft text-base text-muted"
          />
          <span className="mt-1 block text-xs font-normal text-muted">
            لتغيير البريد الإلكتروني استخدم بوابة الحساب الآمنة.
          </span>
        </label>

        <label className="text-sm font-bold text-secondary">
          <span>رقم الهاتف</span>
          <input
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            maxLength={50}
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            spellCheck={false}
            placeholder="مثال: +249 91 234 5678…"
            className="app-input mt-2 text-base tabular-nums"
          />
        </label>

        <label className="text-sm font-bold text-secondary sm:col-span-2">
          <span>نبذة مختصرة (اختياري)</span>
          <textarea
            value={bio}
            onChange={(event) => setBio(event.target.value)}
            maxLength={1000}
            rows={4}
            className="app-input mt-2 py-3 text-base"
            placeholder="اكتب نبذة مختصرة عن خبرتك أو هدفك التدريبي…"
          />
        </label>
      </div>

      <div aria-live="polite">
        {error && (
          <p
            role="alert"
            className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm font-medium text-danger"
          >
            {error}
          </p>
        )}
        {message && (
          <p
            role="status"
            className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-semibold text-emerald-800"
          >
            <CheckCircleIcon className="h-4 w-4 shrink-0" />
            <span>{message}</span>
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={busy}
        className="app-button app-button-primary mt-6 min-h-12 px-7 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy && <SpinnerIcon className="h-4 w-4 animate-spin" />}
        <span>حفظ البيانات</span>
      </button>
    </form>
  );
}
