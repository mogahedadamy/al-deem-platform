// نموذج استفسار (client) — يسجّل Lead في core-api عبر /api/contact.
"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateFields(values: {
  name: string;
  email: string;
  message: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  if (!values.name) errors.name = "يرجى إدخال الاسم الكامل.";
  if (!values.email) {
    errors.email = "يرجى إدخال البريد الإلكتروني.";
  } else if (!EMAIL_PATTERN.test(values.email)) {
    errors.email = "يرجى إدخال بريد إلكتروني صحيح، مثل name@example.com.";
  }
  if (!values.message) {
    errors.message = "يرجى كتابة تفاصيل استفسارك.";
  }
  return errors;
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  useEffect(() => {
    if (!dirty || sent) return;
    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [dirty, sent]);

  function clearFieldError(field: FieldName) {
    setDirty(true);
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function submitForm(form: HTMLFormElement) {
    const raw = new FormData(form);
    const payload = {
      name: String(raw.get("name") ?? "").trim(),
      email: String(raw.get("email") ?? "").trim(),
      phone: String(raw.get("phone") ?? "").trim(),
      subject: String(raw.get("subject") ?? "استفسار عام").trim(),
      message: String(raw.get("message") ?? "").trim(),
    };

    const nextErrors = validateFields(payload);
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      const firstInvalid = (["name", "email", "message"] as const).find(
        (key) => nextErrors[key],
      );
      if (firstInvalid) {
        const el = form.elements.namedItem(firstInvalid);
        if (el instanceof HTMLElement) el.focus();
      }
      return;
    }

    setBusy(true);
    setServerError(null);
    setFieldErrors({});

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(() => null);

    setBusy(false);

    if (res && res.ok) {
      setSent(true);
      setDirty(false);
      form.reset();
    } else {
      const body = res ? await res.json().catch(() => ({})) : {};
      setServerError(
        (body as { message?: string }).message ??
          "تعذر الإرسال — حاول مرة أخرى بعد قليل.",
      );
    }
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    void submitForm(event.currentTarget);
  }

  function onTextareaKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      if (formRef.current && !busy) {
        formRef.current.requestSubmit();
      }
    }
  }

  if (sent) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="card border-emerald-200 bg-emerald-50/80 p-8 text-center max-lg:order-first"
      >
        <CheckCircle2
          className="mx-auto h-10 w-10 text-emerald-700"
          aria-hidden="true"
        />
        <p className="mt-4 text-2xl font-black text-emerald-800">
          تم استلام استفسارك بنجاح
        </p>
        <p className="mt-2 text-sm leading-7 text-emerald-900">
          شكراً لتواصلك — سنرد على بريدك الإلكتروني خلال يوم عمل واحد.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="button button-ghost mt-6 !border-emerald-600/40 !bg-white !text-emerald-800 hover:!border-emerald-700 hover:!bg-emerald-50"
        >
          إرسال استفسار آخر
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      id="contact-form"
      noValidate
      onSubmit={onSubmit}
      className="card scroll-mt-24 p-6 max-lg:order-first md:p-8"
      aria-labelledby="form-title"
    >
      <h2 id="form-title" className="text-xl font-black text-secondary">
        أرسل استفسارك
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        نرد عادة خلال يوم عمل واحد.
      </p>

      <div className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-bold text-secondary"
          >
            الاسم الكامل
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={200}
            autoComplete="name"
            placeholder="مثال: محمد أحمد علي…"
            aria-invalid={Boolean(fieldErrors.name) || undefined}
            aria-describedby={fieldErrors.name ? "name-error" : undefined}
            onChange={() => clearFieldError("name")}
            className="form-control text-base"
          />
          {fieldErrors.name && (
            <p
              id="name-error"
              role="alert"
              className="mt-1.5 text-xs font-bold text-red-700"
            >
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-bold text-secondary"
            >
              البريد الإلكتروني
            </label>
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              required
              autoComplete="email"
              spellCheck={false}
              dir="ltr"
              placeholder="name@example.com…"
              aria-invalid={Boolean(fieldErrors.email) || undefined}
              aria-describedby={fieldErrors.email ? "email-error" : undefined}
              onChange={() => clearFieldError("email")}
              className="form-control text-base"
            />
            {fieldErrors.email && (
              <p
                id="email-error"
                role="alert"
                className="mt-1.5 text-xs font-bold text-red-700"
              >
                {fieldErrors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-sm font-bold text-secondary"
            >
              رقم الهاتف (اختياري)
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              spellCheck={false}
              dir="ltr"
              placeholder="+249 91 234 5678…"
              onChange={() => setDirty(true)}
              className="form-control text-base"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="subject"
            className="mb-2 block text-sm font-bold text-secondary"
          >
            موضوع الاستفسار
          </label>
          <select
            id="subject"
            name="subject"
            onChange={() => setDirty(true)}
            className="form-control text-base"
          >
            <option>التسجيل في دورة</option>
            <option>محتوى الدورات والشهادات</option>
            <option>التدريب المؤسسي</option>
            <option>استفسار عام</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-bold text-secondary"
          >
            رسالتك
          </label>
          <textarea
            id="message"
            name="message"
            required
            maxLength={4000}
            rows={5}
            placeholder="اكتب تفاصيل استفسارك أو البرنامج المطلوب…"
            aria-invalid={Boolean(fieldErrors.message) || undefined}
            aria-describedby={
              fieldErrors.message ? "message-error message-hint" : "message-hint"
            }
            onChange={() => clearFieldError("message")}
            onKeyDown={onTextareaKeyDown}
            className="form-control resize-y text-base leading-7"
          />
          {fieldErrors.message && (
            <p
              id="message-error"
              role="alert"
              className="mt-1.5 text-xs font-bold text-red-700"
            >
              {fieldErrors.message}
            </p>
          )}
          <p id="message-hint" className="mt-1.5 text-xs text-muted-foreground">
            يمكنك الإرسال السريع بالضغط على{" "}
            <kbd
              translate="no"
              dir="ltr"
              className="rounded border border-border bg-surface-soft px-1.5 py-0.5 font-mono text-[11px] text-secondary"
            >
              Ctrl+Enter
            </kbd>
          </p>
        </div>
      </div>

      <div aria-live="polite">
        {serverError && (
          <p
            role="alert"
            className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700"
          >
            {serverError}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={busy}
        aria-busy={busy}
        className="button button-primary mt-7 w-full disabled:cursor-not-allowed disabled:opacity-70"
      >
        {busy && (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        )}
        <span>إرسال الاستفسار</span>
      </button>
    </form>
  );
}
