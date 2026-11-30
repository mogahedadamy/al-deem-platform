import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import {
  ArrowLeftIcon,
  AwardIcon,
  BookOpenIcon,
  CalendarIcon,
  CheckCircleIcon,
  ExternalLinkIcon,
  RadioIcon,
  ShieldIcon,
} from "@/components/icons";
import { siteUrl } from "@/lib/site-url";

const PILLARS = [
  {
    number: "01",
    title: "تعلّم منظم",
    description:
      "دروس مرتّبة في وحدات واضحة مع حفظ تلقائي لتقدمك بين الهاتف والحاسوب.",
    Icon: BookOpenIcon,
  },
  {
    number: "02",
    title: "اختبارات موثوقة",
    description:
      "تصحيح خادمي فوري ونتيجة دقيقة وسجل محاولات واضح لكل اختبار.",
    Icon: CheckCircleIcon,
  },
  {
    number: "03",
    title: "شهادة رقمية",
    description:
      "إصدار مباشر عند استكمال المتطلبات مع رمز تحقق رسمي عبر الموقع العام.",
    Icon: AwardIcon,
  },
] as const;

export default async function Home() {
  if (await auth()) redirect("/dashboard");

  return (
    <div className="flex flex-1 flex-col bg-background">
      <section className="app-header-ink border-b border-white/10">
        <div className="app-container py-12 sm:py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2.5 text-xs font-extrabold tracking-wide text-primary">
                <span className="h-px w-6 bg-primary" aria-hidden="true" />
                <span>منصة التعلم الموحدة — مركز العميد</span>
              </p>

              <h1 className="mt-5 text-[2rem] font-black leading-[1.24] tracking-[-0.025em] text-white sm:text-[2.75rem] lg:text-[3.1rem]">
                تعلّم بوضوح، وتابع تقدمك حتى الشهادة
              </h1>

              <p className="mt-4 max-w-xl text-base leading-8 text-white/80 sm:text-[1.0625rem]">
                دوراتك المسجّلة، دروسك، جلساتك المباشرة، اختباراتك وشهاداتك
                الرقمية في مساحة واحدة بحساب موحد وتجربة مصممة للهاتف وسطح
                المكتب.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/login?callbackUrl=/dashboard"
                  className="app-button app-button-gold min-h-12 px-6 text-sm sm:min-w-44"
                >
                  <span>تسجيل الدخول</span>
                  <ArrowLeftIcon className="h-4 w-4" />
                </Link>
                <a
                  href={siteUrl("/courses")}
                  className="app-button min-h-12 border-white/25 bg-white/10 px-6 text-sm text-white hover:border-white/45 hover:bg-white/15"
                >
                  <span>تصفح الدورات</span>
                  <ExternalLinkIcon className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-white/65">
                <ShieldIcon className="h-4 w-4 shrink-0 text-primary" />
                <span>دخول موحّد وآمن يربط الموقع الرسمي بمنصة التعلم</span>
              </p>
            </div>

            <aside
              aria-label="معاينة مساحة المتدرب"
              className="overflow-hidden rounded-[var(--radius-xl)] border border-white/14 bg-surface text-foreground shadow-[var(--shadow-md)]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-soft px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-success" aria-hidden="true" />
                  <span className="text-xs font-extrabold text-secondary">
                    مساحة المتدرب
                  </span>
                </div>
                <span
                  translate="no"
                  className="text-[0.7rem] font-bold tracking-wide text-muted"
                >
                  Alameed Learning
                </span>
              </div>

              <div className="divide-y divide-border p-5 sm:p-6">
                <div className="pb-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[0.72rem] font-extrabold text-primary-dark">
                        الدورة النشطة
                      </p>
                      <p className="mt-1 text-base font-black text-secondary">
                        إدارة المشاريع الاحترافية — المسار التطبيقي
                      </p>
                    </div>
                    <span className="app-badge shrink-0 border-primary/30 bg-primary-light text-primary-dark tabular-nums">
                      75%
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="mb-2 flex items-center justify-between text-xs font-bold text-muted">
                      <span>التقدم في الوحدات</span>
                      <span className="tabular-nums text-secondary">
                        9 من 12 درسًا
                      </span>
                    </div>
                    <div
                      className="app-progress-track"
                      role="progressbar"
                      aria-label="نسبة إنجاز الدورة في المعاينة"
                      aria-valuenow={75}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div className="app-progress-fill w-3/4" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 py-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[var(--radius-md)] border border-border bg-surface-soft text-secondary">
                      <CalendarIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-extrabold text-secondary">
                        الجلسة المباشرة القادمة
                      </p>
                      <p className="mt-0.5 text-xs text-muted tabular-nums">
                        الثلاثاء — 07:30 مساءً بتوقيت الخرطوم
                      </p>
                    </div>
                  </div>
                  <span className="app-badge shrink-0 border-success/25 bg-success-soft text-success">
                    <RadioIcon className="h-3.5 w-3.5" />
                    <span>مباشر</span>
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 pt-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[var(--radius-md)] border border-primary/30 bg-primary-light text-primary-dark">
                      <AwardIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-extrabold text-secondary">
                        شهادة رقمية قابلة للتحقق
                      </p>
                      <p
                        translate="no"
                        dir="ltr"
                        className="mt-0.5 text-start text-xs font-semibold text-muted tabular-nums"
                      >
                        ALM-2026-0418
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-extrabold text-success">
                    <CheckCircleIcon className="h-4 w-4" />
                    <span>موثّقة</span>
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section aria-label="مزايا منصة التعلم" className="bg-background">
        <div className="app-container py-12 sm:py-16">
          <div className="grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-x-reverse md:divide-border">
            {PILLARS.map(({ number, title, description, Icon }) => (
              <div
                key={number}
                className="min-w-0 md:px-7 md:first:ps-0 md:last:pe-0"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-black tracking-widest text-primary-dark tabular-nums">
                    {number}
                  </span>
                  <span className="grid h-9 w-9 place-items-center rounded-[var(--radius-sm)] border border-border bg-surface text-secondary shadow-[var(--shadow-xs)]">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-black text-secondary">
                  {title}
                </h2>
                <p className="mt-2 text-sm leading-7 text-muted">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
