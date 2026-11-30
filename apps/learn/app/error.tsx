"use client";

import Link from "next/link";
import { AlertTriangleIcon, ArrowLeftIcon } from "@/components/icons";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      className="app-page flex flex-1 items-center justify-center"
      role="alert"
    >
      <section className="app-card w-full max-w-lg border-t-2 border-t-danger p-7 text-center sm:p-10">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-[var(--radius-md)] border border-danger/20 bg-danger-soft text-danger">
          <AlertTriangleIcon className="h-6 w-6" />
        </span>
        <p className="app-kicker mt-4 text-danger">تعذر إكمال الطلب</p>
        <h1 className="mt-2 text-2xl font-black text-secondary sm:text-3xl">
          حدث خطأ غير متوقع
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted sm:text-base sm:leading-8">
          لم نتمكن من تحميل هذه الصفحة الآن. أعد المحاولة، وإن استمرت المشكلة
          فعد إلى لوحة التحكم أو تواصل مع فريق المركز.
        </p>
        {error.digest && (
          <p className="mt-4 text-xs text-muted">
            رمز المرجع:{" "}
            <code
              translate="no"
              className="rounded-[var(--radius-sm)] bg-surface-soft px-2 py-0.5 font-mono text-secondary tabular-nums"
            >
              {error.digest}
            </code>
          </p>
        )}
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="app-button app-button-primary min-h-12 px-5"
          >
            إعادة المحاولة
          </button>
          <Link
            href="/dashboard"
            className="app-button app-button-outline min-h-12 px-5"
          >
            <span>لوحة التحكم</span>
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
