// 404 عربية — صفحة الخطأ للموقع العام.
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] flex-1 flex-col bg-background">
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
        <p className="text-6xl font-black tracking-tight text-primary tabular-nums">
          404
        </p>
        <h1 className="mt-5 text-2xl font-black text-secondary [text-wrap:balance] md:text-3xl">
          الصفحة غير موجودة
        </h1>
        <p className="mt-3 max-w-md text-base leading-8 text-muted-foreground">
          الرابط الذي طلبته غير متاح أو تم نقله. يمكنك العودة للرئيسية أو
          تصفّح الدورات المتاحة.
        </p>
        <div className="mt-8 flex flex-col gap-3 max-sm:w-full max-sm:max-w-xs sm:flex-row">
          <Link href="/" className="button button-primary">
            الصفحة الرئيسية
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/courses" className="button button-ghost">
            تصفّح الدورات
          </Link>
        </div>
      </div>
    </div>
  );
}
