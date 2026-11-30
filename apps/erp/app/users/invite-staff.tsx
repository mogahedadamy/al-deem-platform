"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircleIcon,
  PlusIcon,
  SpinnerIcon,
} from "@/components/icons";
import { OperationError } from "../operation-feedback";

type Role = { key: string; label: string };
type FieldErrors = { fullName?: string; email?: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function InviteStaff({ roles }: { roles: Role[] }) {
  const router = useRouter();
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [roleKey, setRoleKey] = useState("instructor");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function openForm() {
    setOpen(true);
    setMessage(null);
    setError(null);
    setFieldErrors({});
    window.requestAnimationFrame(() => nameInputRef.current?.focus());
  }

  function closeForm() {
    setOpen(false);
    setError(null);
    setFieldErrors({});
    window.requestAnimationFrame(() => openButtonRef.current?.focus());
  }

  async function sendInvite() {
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const nextErrors: FieldErrors = {};

    if (trimmedName.length < 2) {
      nextErrors.fullName = "أدخل الاسم الكامل (حرفان على الأقل).";
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "أدخل بريدًا إلكترونيًا صحيحًا.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setError(null);
      if (nextErrors.fullName) {
        nameInputRef.current?.focus();
      } else if (nextErrors.email) {
        emailInputRef.current?.focus();
      }
      return;
    }

    setBusy(true);
    setError(null);
    setFieldErrors({});
    setMessage(null);
    try {
      const response = await fetch("/api/users/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: trimmedName,
          email: trimmedEmail,
          roleKey,
        }),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as {
          message?: string;
        } | null;
        setError(body?.message ?? "تعذر إرسال الدعوة.");
        return;
      }
      setMessage("أُرسلت دعوة تفعيل الحساب بنجاح.");
      setFullName("");
      setEmail("");
      setOpen(false);
      router.refresh();
      window.requestAnimationFrame(() => openButtonRef.current?.focus());
    } catch {
      setError("تعذر الاتصال بالخدمة. تحقق من الشبكة ثم أعد المحاولة.");
    } finally {
      setBusy(false);
    }
  }

  const invitableRoles = roles.filter(
    (role) => role.key !== "student" && role.key !== "system_admin",
  );

  return (
    <div>
      {!open ? (
        <button
          ref={openButtonRef}
          type="button"
          onClick={openForm}
          className="app-button app-button-primary min-h-11"
        >
          <PlusIcon className="h-4 w-4" />
          <span>دعوة موظف أو مدرب</span>
        </button>
      ) : (
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            void sendInvite();
          }}
          className="app-card mt-4 grid gap-4 p-4 sm:p-5 lg:grid-cols-3"
        >
          <div>
            <label
              htmlFor="invite-full-name"
              className="block text-sm font-bold text-secondary"
            >
              الاسم الكامل
            </label>
            <input
              ref={nameInputRef}
              id="invite-full-name"
              type="text"
              value={fullName}
              onChange={(event) => {
                setFullName(event.target.value);
                if (fieldErrors.fullName && event.target.value.trim().length >= 2) {
                  setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                }
              }}
              placeholder="مثال: سارة محمد علي…"
              autoComplete="name"
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={
                fieldErrors.fullName ? "invite-full-name-error" : undefined
              }
              className="app-input mt-2 text-base"
            />
            {fieldErrors.fullName && (
              <p
                id="invite-full-name-error"
                className="mt-1.5 text-xs font-bold text-danger"
              >
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="invite-email"
              className="block text-sm font-bold text-secondary"
            >
              البريد الإلكتروني
            </label>
            <input
              ref={emailInputRef}
              id="invite-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (
                  fieldErrors.email &&
                  EMAIL_PATTERN.test(event.target.value.trim())
                ) {
                  setFieldErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              dir="ltr"
              translate="no"
              spellCheck={false}
              placeholder="staff@alameedtraining.com…"
              autoComplete="email"
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={
                fieldErrors.email ? "invite-email-error" : undefined
              }
              className="app-input mt-2 text-base"
            />
            {fieldErrors.email && (
              <p
                id="invite-email-error"
                className="mt-1.5 text-xs font-bold text-danger"
              >
                {fieldErrors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="invite-role"
              className="block text-sm font-bold text-secondary"
            >
              الدور الأول
            </label>
            <select
              id="invite-role"
              value={roleKey}
              onChange={(event) => setRoleKey(event.target.value)}
              className="app-input mt-2 cursor-pointer bg-surface text-base"
            >
              {invitableRoles.map((role) => (
                <option key={role.key} value={role.key}>
                  {role.label}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl border border-primary/25 bg-primary-light/35 px-3.5 py-2.5 text-xs leading-6 text-secondary lg:col-span-3">
            سيصل إلى المدعو رابط آمن لتأكيد البريد وتعيين كلمة المرور. لا تمنحه الدعوة صلاحيات مدير النظام.
          </div>

          <div className="flex flex-col gap-2 sm:flex-row lg:col-span-3">
            <button
              type="submit"
              disabled={busy}
              aria-busy={busy}
              className="app-button app-button-primary min-h-11 disabled:opacity-60"
            >
              {busy && <SpinnerIcon className="h-4 w-4 animate-spin" />}
              <span>إرسال الدعوة</span>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={closeForm}
              className="app-button app-button-outline min-h-11"
            >
              إلغاء
            </button>
          </div>

          <div className="lg:col-span-3">
            <OperationError
              message={error}
              busy={busy}
              onRetry={() => void sendInvite()}
            />
          </div>
        </form>
      )}
      <div aria-live="polite">
        {message && (
          <p
            role="status"
            className="mt-3 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm font-semibold text-emerald-800"
          >
            <CheckCircleIcon className="h-4 w-4 shrink-0 text-success" />
            <span>{message}</span>
          </p>
        )}
      </div>
    </div>
  );
}
