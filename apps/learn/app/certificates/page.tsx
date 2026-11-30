// شهاداتي — الطالب يرى شهاداته الرقمية ويطلب النسخة الورقية.
import { auth } from "@/auth";
import Image from "next/image";
import Link from "next/link";
import type { Certificate } from "@alameed/api-client";
import { siteUrl } from "@/lib/site-url";
import {
  AlertTriangleIcon,
  AwardIcon,
  CalendarIcon,
  ExternalLinkIcon,
  LockIcon,
} from "@/components/icons";
import { RequestPaperForm } from "./client";

export const metadata = { title: "شهاداتي" };

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001/v1";

export default async function CertificatesPage() {
  const session = await auth();
  const token = (session as { accessToken?: string } | null)?.accessToken;

  if (!token) {
    return (
      <div className="app-page max-w-3xl">
        <div className="app-card p-8 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-surface-soft text-secondary">
            <LockIcon className="h-5 w-5" />
          </div>
          <h1 className="text-xl font-black text-secondary">سجّل الدخول أولًا</h1>
          <p className="mt-2 text-sm text-muted">
            تحتاج إلى تسجيل الدخول لعرض شهاداتك المعتمدة وطلب النسخة الورقية.
          </p>
          <Link href="/login" className="app-button app-button-primary mt-5 min-h-11">
            تسجيل الدخول
          </Link>
        </div>
      </div>
    );
  }

  const res = await fetch(`${API_BASE}/me/certificates`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  const failed = !res.ok;
  const data = res.ok
    ? ((await res.json()) as { items: Certificate[] })
    : { items: [] };

  return (
    <div className="flex flex-1 flex-col">
      <header className="app-header-band">
        <div className="app-container py-8 sm:py-10">
          <nav className="mb-3 text-sm text-muted" aria-label="مسار التنقل">
            <Link href="/dashboard" className="transition-colors hover:text-primary-dark">
              لوحة التحكم
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="font-semibold text-secondary">شهاداتي</span>
          </nav>
          <p className="app-kicker">إنجازاتك</p>
          <h1 className="app-title">شهاداتي</h1>
          <p className="app-description">
            الشهادات الرقمية تصدر تلقائيًا عند اجتياز اختبار الدورة بنسبة{" "}
            <span className="font-bold tabular-nums text-secondary">70%</span>{" "}
            فأكثر — ويمكنك طلب نسخة ورقية رسمية لأي شهادة.
          </p>
        </div>
      </header>

      <div className="app-page flex-1">
        {failed ? (
          <div
            className="app-alert border-amber-200 bg-amber-50 text-amber-900"
            role="alert"
          >
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-800">
              <AlertTriangleIcon className="h-5 w-5" />
            </div>
            <p className="font-black">تعذر تحميل شهاداتك حالياً</p>
            <p className="mt-2 text-sm leading-7">
              لم تتأثر شهاداتك. حدّث الصفحة أو حاول بعد قليل.
            </p>
          </div>
        ) : data.items.length === 0 ? (
          <div className="app-empty">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-soft text-secondary">
              <AwardIcon className="h-5 w-5" />
            </div>
            <p className="font-bold text-secondary">لا شهادات بعد</p>
            <p className="mt-1 text-sm text-muted">
              أكمل دورة واجتز اختبارها النهائي لتصدر شهادتك تلقائيًا.
            </p>
            <Link
              href="/dashboard"
              className="app-button app-button-primary mt-5 min-h-11 text-sm"
            >
              العودة إلى دوراتي
            </Link>
          </div>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2">
            {data.items.map((certificate) => {
              if (!certificate.id || !certificate.serialNumber) return null;
              return (
                <li
                  key={certificate.id}
                  className="app-card flex flex-col overflow-hidden"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-border bg-secondary px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white p-1">
                        <Image
                          src="/brand/logo.webp"
                          width={36}
                          height={36}
                          alt=""
                          className="h-9 w-9 object-contain"
                        />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-white">
                          مركز العميد للتدريب
                        </p>
                        <p className="text-xs text-white/75">
                          شهادة إتمام معتمدة
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-primary px-3 py-1 text-xs font-black tabular-nums text-secondary">
                      {certificate.finalScore}%
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="text-lg font-bold leading-8 text-secondary">
                      {certificate.courseTitle}
                    </h2>

                    <p className="mt-2 inline-flex items-center gap-1.5 text-sm tabular-nums text-muted">
                      <CalendarIcon className="h-4 w-4 shrink-0" />
                      <span>
                        صدرت في{" "}
                        {new Date(certificate.issuedAt ?? "").toLocaleDateString(
                          "ar-EG",
                          { dateStyle: "long" },
                        )}
                      </span>
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface-soft/70 px-3.5 py-2.5 text-xs">
                      <span className="font-semibold text-muted">الرقم التسلسلي</span>
                      <span
                        dir="ltr"
                        translate="no"
                        className="font-mono font-bold tabular-nums text-secondary"
                      >
                        {certificate.serialNumber}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      <a
                        href={`${siteUrl("/verify")}?serial=${encodeURIComponent(
                          certificate.serialNumber,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary-dark transition-colors hover:text-secondary"
                      >
                        صفحة التحقق
                        <ExternalLinkIcon className="h-4 w-4" />
                      </a>
                    </div>

                    <RequestPaperForm certificateId={certificate.id} />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
