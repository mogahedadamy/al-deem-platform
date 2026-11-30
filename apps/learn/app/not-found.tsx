import Link from "next/link";
import { ArrowLeftIcon, ExternalLinkIcon } from "@/components/icons";
import { siteUrl } from "@/lib/site-url";

export default function NotFound() {
  return (
    <div className="app-page flex flex-1 items-center justify-center">
      <section className="app-card w-full max-w-lg p-7 text-center sm:p-10">
        <p className="app-kicker">خطأ في المسار</p>
        <p
          dir="ltr"
          className="mt-3 text-5xl font-black tracking-tight text-primary-dark tabular-nums sm:text-6xl"
        >
          404
        </p>
        <h1 className="mt-4 text-2xl font-black text-secondary sm:text-3xl">
          الصفحة غير موجودة
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted sm:text-base sm:leading-8">
          الرابط المطلوب غير متاح أو ربما تم نقله. يمكنك العودة إلى لوحة التحكم
          أو تصفح الدورات المتاحة.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/dashboard"
            className="app-button app-button-primary min-h-12 px-5"
          >
            <span>لوحة التحكم</span>
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
          <a
            href={siteUrl("/courses")}
            className="app-button app-button-outline min-h-12 px-5"
          >
            <span>تصفّح الدورات</span>
            <ExternalLinkIcon className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
