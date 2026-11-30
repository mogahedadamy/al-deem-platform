import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeCheck,
  CalendarDays,
  GraduationCap,
  Hash,
  Search,
  ShieldCheck,
  UserRound,
  XCircle,
} from "lucide-react";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "التحقق من الشهادات",
  description:
    "تحقق من صحة شهادة صادرة عن مركز العميد للتدريب باستخدام رقمها التسلسلي.",
};

type SearchParams = Promise<{ serial?: string }>;
const API_PUB = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001/v1";

type CertInfo = {
  serialNumber: string;
  studentName: string;
  courseTitle: string;
  finalScore: number;
  issuedAt: string;
  valid: boolean;
};

async function verify(
  serial: string,
): Promise<{ result: CertInfo | null; unavailable: boolean }> {
  try {
    const response = await fetch(
      `${API_PUB}/public/certificates/${encodeURIComponent(serial)}`,
      { next: { revalidate: 300 } },
    );
    if (response.status === 404) return { result: null, unavailable: false };
    if (!response.ok) return { result: null, unavailable: true };
    return { result: (await response.json()) as CertInfo, unavailable: false };
  } catch {
    return { result: null, unavailable: true };
  }
}

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const serial = (sp.serial ?? "").trim();
  const verification = serial
    ? await verify(serial)
    : { result: null, unavailable: false };

  return (
    <>
      <PageHero
        eyebrow="توثيق رقمي"
        title="تحقق من صحة الشهادة في ثوانٍ"
        description="أدخل الرقم التسلسلي المدوّن على الشهادة لعرض بياناتها الرسمية مباشرة من سجل المركز."
      />

      <section className="section-shell pt-8 md:pt-12">
        <Container className="max-w-3xl">
          <form
            method="GET"
            role="search"
            className="search-shell flex flex-col !items-stretch gap-2 !p-2 sm:flex-row sm:!items-center"
          >
            <label className="relative min-w-0 flex-1">
              <span className="sr-only">الرقم التسلسلي للشهادة</span>
              <Hash
                className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                name="serial"
                type="text"
                defaultValue={serial}
                dir="ltr"
                required
                spellCheck={false}
                autoComplete="off"
                autoCapitalize="characters"
                placeholder="مثال: ALD-2026-000142…"
                className="h-12 w-full rounded-lg bg-transparent pr-12 pl-4 font-mono text-base uppercase text-secondary placeholder:text-muted-foreground/80 focus:outline-none"
              />
            </label>
            <button type="submit" className="button button-primary h-12 sm:min-w-32">
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>تحقق</span>
            </button>
          </form>

          <div className="mt-4 flex items-start gap-2.5 px-2 text-xs leading-6 text-muted-foreground">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-success"
              aria-hidden="true"
            />
            <span>
              لا نعرض أي بيانات إضافية عن المتدرب، وتستخدم الصفحة للتحقق من صحة
              الشهادة فقط.
            </span>
          </div>

          {serial && verification.unavailable && (
            <div
              className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center"
              role="alert"
            >
              <p className="font-black text-amber-900">
                خدمة التحقق غير متاحة مؤقتاً
              </p>
              <p className="mt-2 text-sm text-amber-800">
                يرجى المحاولة بعد قليل أو التواصل مع المركز.
              </p>
            </div>
          )}

          {serial && !verification.unavailable && verification.result && (
            <article className="card mt-8 overflow-hidden border-emerald-200">
              <div className="flex items-center gap-4 border-b border-emerald-200/80 bg-emerald-50/90 p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-700 text-white">
                  <BadgeCheck className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-emerald-800">
                    نتيجة التحقق الرسمي
                  </p>
                  <h2 className="mt-0.5 text-xl font-black text-emerald-950">
                    شهادة صحيحة ومسجلة
                  </h2>
                </div>
              </div>

              <dl className="grid gap-px bg-border sm:grid-cols-2">
                <div className="bg-surface p-5">
                  <dt className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                    <UserRound
                      className="h-4 w-4 text-primary"
                      aria-hidden="true"
                    />
                    <span>اسم المتدرب</span>
                  </dt>
                  <dd className="mt-2 font-black text-secondary">
                    {verification.result.studentName}
                  </dd>
                </div>

                <div className="bg-surface p-5">
                  <dt className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                    <GraduationCap
                      className="h-4 w-4 text-primary"
                      aria-hidden="true"
                    />
                    <span>البرنامج</span>
                  </dt>
                  <dd className="mt-2 font-black text-secondary">
                    {verification.result.courseTitle}
                  </dd>
                </div>

                <div className="bg-surface p-5">
                  <dt className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                    <BadgeCheck
                      className="h-4 w-4 text-primary"
                      aria-hidden="true"
                    />
                    <span>النتيجة</span>
                  </dt>
                  <dd className="mt-2 font-black text-secondary tabular-nums">
                    {verification.result.finalScore}%
                  </dd>
                </div>

                <div className="bg-surface p-5">
                  <dt className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                    <CalendarDays
                      className="h-4 w-4 text-primary"
                      aria-hidden="true"
                    />
                    <span>تاريخ الإصدار</span>
                  </dt>
                  <dd className="mt-2 font-black text-secondary tabular-nums">
                    {new Intl.DateTimeFormat("ar-EG", {
                      dateStyle: "long",
                    }).format(new Date(verification.result.issuedAt))}
                  </dd>
                </div>
              </dl>

              <p className="border-t border-border bg-surface-soft px-6 py-4 text-center text-xs text-muted-foreground">
                الرقم التسلسلي:{" "}
                <span
                  dir="ltr"
                  translate="no"
                  className="font-mono font-bold text-secondary tabular-nums"
                >
                  {verification.result.serialNumber}
                </span>
              </p>
            </article>
          )}

          {serial && !verification.unavailable && !verification.result && (
            <div
              className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-center"
              role="alert"
            >
              <XCircle
                className="mx-auto h-10 w-10 text-red-600"
                aria-hidden="true"
              />
              <h2 className="mt-3 font-black text-red-900">
                لم نعثر على شهادة بهذا الرقم
              </h2>
              <p className="mt-2 text-sm leading-7 text-red-700">
                تأكد من كتابة الرقم كما يظهر على الشهادة. إذا استمرت المشكلة،{" "}
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center font-black underline underline-offset-4"
                >
                  تواصل معنا
                </Link>
                .
              </p>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
