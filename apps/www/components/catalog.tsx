import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AlertCircle, ArrowLeft, BookOpen, Clock3, Radio } from "lucide-react";
import type { Course, CourseLevel } from "@/lib/api";

const LEVEL_LABEL: Record<CourseLevel, string> = {
  beginner: "مبتدئ",
  intermediate: "متوسط",
  advanced: "متقدم",
};

export function LevelBadge({ level, className = "" }: { level: CourseLevel; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-border bg-surface/95 px-3 py-1 text-xs font-extrabold text-secondary shadow-xs backdrop-blur-xs ${className}`.trim()}
    >
      {LEVEL_LABEL[level] ?? level}
    </span>
  );
}

export function formatPrice(amount: number, currency: string): string {
  if (amount === 0) return "مجاناً";
  const formatted = new Intl.NumberFormat("ar-EG", { maximumFractionDigits: 0 }).format(amount);
  return `${formatted} ${currency === "SDG" ? "ج.س" : currency}`;
}

function localImage(url: string | null): string | null {
  if (!url) return null;
  if (url.startsWith("/")) return url;
  try {
    const parsed = new URL(url);
    if (["alameedtraining.com", "www.alameedtraining.com"].includes(parsed.hostname)) return parsed.pathname;
  } catch {
    return null;
  }
  return null;
}

export function CourseCard({ course, priority = false }: { course: Course; priority?: boolean }) {
  const image = localImage(course.coverImageUrl);

  return (
    <article className="card card-interactive group flex h-full flex-col overflow-hidden">
      <Link
        href={`/courses/${course.slug}`}
        className="relative block aspect-[16/10] overflow-hidden border-b border-border bg-surface-ink"
        aria-label={`عرض دورة ${course.title}`}
      >
        {image ? (
          <Image
            src={image}
            alt={`غلاف دورة ${course.title}`}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-surface-ink">
            <BookOpen className="h-10 w-10 text-accent/80" aria-hidden="true" />
          </div>
        )}
        <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
          <LevelBadge level={course.level} />
          {course.hasLiveSessions && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-700 px-3 py-1 text-xs font-bold text-white shadow-xs">
              <Radio className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              بث مباشر
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <Link href={`/courses/${course.slug}`} className="block max-lg:inline-flex max-lg:min-h-11 max-lg:items-center">
          <h3 className="text-lg font-black leading-snug text-secondary transition-colors duration-200 group-hover:text-primary-dark">
            {course.title}
          </h3>
        </Link>
        <p className="mt-2.5 line-clamp-2 text-sm leading-7 text-muted-foreground">{course.summary}</p>
        <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-muted-foreground tabular-nums">
          <Clock3 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{course.durationHours} ساعة تدريبية</span>
        </div>
        <div className="mt-auto flex items-end justify-between gap-4 border-t border-border pt-5">
          <div>
            <span className="block text-xs font-bold text-muted-foreground">رسوم البرنامج</span>
            <span className="mt-0.5 block text-lg font-black text-secondary tabular-nums">
              {formatPrice(course.priceAmount, course.currency)}
            </span>
          </div>
          <Link
            href={`/courses/${course.slug}`}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-[var(--radius-md)] bg-secondary text-white transition-colors duration-200 hover:bg-primary"
            aria-label={`تفاصيل ${course.title}`}
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function EmptyState({ title, hint }: { title: string; hint?: ReactNode }) {
  return (
    <div className="card flex flex-col items-center gap-3 border-dashed px-6 py-14 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-[var(--radius-md)] border border-border bg-surface-soft text-primary-dark">
        <BookOpen className="h-5 w-5" aria-hidden="true" />
      </span>
      <p className="text-base font-black text-secondary">{title}</p>
      {hint && <p className="max-w-lg text-sm leading-7 text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center gap-2.5 rounded-[var(--radius-lg)] border border-red-200 bg-red-50/90 px-6 py-10 text-center" role="alert">
      <AlertCircle className="h-6 w-6 text-red-700" aria-hidden="true" />
      <p className="font-black text-red-900">{message}</p>
      <p className="text-sm text-red-800">حاول تحديث الصفحة، وإن استمرت المشكلة تواصل معنا.</p>
    </div>
  );
}
