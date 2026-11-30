// خطأ تشغيل — واجهة عربية بديلة عن الافتراضية.
"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      className="flex min-h-[65vh] flex-1 flex-col items-center justify-center bg-background px-6 py-20 text-center"
      role="alert"
    >
      <p className="text-xs font-extrabold tracking-wide text-primary">
        تنبيه النظام
      </p>
      <h1 className="mt-4 text-2xl font-black text-secondary [text-wrap:balance] md:text-3xl">
        حدث خطأ غير متوقع
      </h1>
      <p className="mt-3 max-w-md text-base leading-8 text-muted-foreground">
        نعتذر عن الإزعاج — حاول إعادة المحاولة، وإن استمر الخطأ تواصل مع فريق
        المركز.
      </p>
      <div className="mt-8 flex flex-col gap-3 max-sm:w-full max-sm:max-w-xs sm:flex-row">
        <button
          type="button"
          onClick={reset}
          className="button button-primary"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>إعادة المحاولة</span>
        </button>
        <Link href="/contact" className="button button-ghost">
          تواصل معنا
        </Link>
      </div>
    </div>
  );
}
