// شهاداتي — الطالب يرى شهاداته الرقمية ويطلب النسخة الورقية.
import { auth } from "@/auth";
import Link from "next/link";
import { RequestPaperForm } from "./client";
import { siteUrl } from "@/lib/site-url";

export const metadata = { title: "شهاداتي" };

import type { Certificate } from "@alameed/api-client";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001/v1";

export default async function CertificatesPage() {
  const session = await auth();
  const token = (session as { accessToken?: string } | null)?.accessToken;

  if (!token) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        <p className="font-semibold text-secondary">سجّل الدخول أولًا</p>
        <Link href="/login" className="mt-4 inline-block text-primary-dark">
          تسجيل الدخول
        </Link>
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
      <header className="border-b border-border bg-surface">
        <div className="app-container py-8">
          <nav className="mb-3 text-sm text-muted" aria-label="مسار التنقل">
            <Link href="/dashboard" className="hover:text-primary">لوحة التحكم</Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-secondary">شهاداتي</span>
          </nav>
          <p className="app-kicker">إنجازاتك</p>
          <h1 className="app-title">شهاداتي</h1>
          <p className="app-description">الشهادات الرقمية تصدر تلقائيًا عند اجتياز اختبار الدورة بنسبة 70% فأكثر — ويمكن طلب نسخة ورقية رسمية.</p>
        </div>
      </header>

      <div className="app-page flex-1">
        {failed ? (
          <div className="app-alert border-amber-200 bg-amber-50 text-amber-900"><p className="font-black">تعذر تحميل شهاداتك حالياً</p><p className="mt-2 text-sm leading-7">لم تتأثر شهاداتك. حدّث الصفحة أو حاول بعد قليل.</p></div>
        ) : data.items.length === 0 ? (
          <div className="app-empty">
            <p className="font-semibold text-secondary">لا شهادات بعد</p>
            <p className="mt-1 text-sm text-muted">
              أكمل دورة واجتز اختبارها النهائي لتصدر شهادتك تلقائيًا.
            </p>
          </div>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2">
            {data.items.map((c) => {
              if (!c.id || !c.serialNumber) return null;
              return (
              <li
                key={c.id}
                className="app-card flex flex-col overflow-hidden"
              >
                {/* رأس الشهادة */}
                <div className="flex items-center justify-between border-b border-border bg-secondary px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 font-black text-primary">
                      دي
                    </span>
                    <div>
                      <p className="text-sm font-bold text-secondary-foreground">
                        مركز العميد للتدريب
                      </p>
                      <p className="text-xs text-secondary-foreground/70">
                        شهادة إتمام معتمدة
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-secondary">
                    {c.finalScore}%
                  </span>
                </div>
                <div className="flex-1 p-5">
                  <h3 className="text-lg font-bold leading-8 text-secondary">
                    {c.courseTitle}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    صدرت في{" "}
                    {new Date(c.issuedAt ?? "").toLocaleDateString("ar-EG", {
                      dateStyle: "long",
                    })}
                  </p>
                  <p className="mt-3 text-xs text-muted">
                    الرقم التسلسلي:{" "}
                    <span dir="ltr" className="font-mono text-secondary">
                      {c.serialNumber}
                    </span>
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <a
                      href={`${siteUrl("/verify")}?serial=${encodeURIComponent(c.serialNumber)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-primary-dark hover:text-primary max-lg:inline-flex max-lg:min-h-11 max-lg:items-center"
                    >
                      صفحة التحقق ↗
                    </a>
                  </div>
                  <RequestPaperForm certificateId={c.id!} />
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
