import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { NewCourseForm } from "./course-form";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001/v1";

export const metadata = { title: "إنشاء دورة" };

export default async function NewCoursePage() {
  const session = await auth();
  if (!session) redirect("/login?callbackUrl=/instructor/courses/new");

  const categoriesResponse = await fetch(`${API_BASE}/public/categories`, {
    next: { revalidate: 300 },
  }).catch(() => null);
  const categories = categoriesResponse?.ok
    ? ((await categoriesResponse.json()) as {
        items: { id: string; nameAr: string }[];
      }).items
    : [];

  return (
    <div className="flex flex-1 flex-col">
      <header className="app-header-band">
        <div className="app-container max-w-3xl py-8">
          <nav className="mb-3 text-sm text-muted" aria-label="مسار التنقل">
            <Link
              href="/dashboard"
              className="inline-flex min-h-11 items-center font-bold transition-colors hover:text-primary-dark"
            >
              لوحة التحكم
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-secondary">
              دورة جديدة
            </span>
          </nav>
          <p className="app-kicker">مساحة المدرب</p>
          <h1 className="app-title">إنشاء دورة جديدة</h1>
          <p className="app-description">
            ابدأ بالمعلومات الأساسية، ثم أضف الأقسام والدروس قبل إرسال الدورة للمراجعة.
          </p>
        </div>
      </header>

      <div className="app-page max-w-3xl flex-1">
        <ol
          className="grid gap-2.5 text-sm sm:grid-cols-3"
          aria-label="خطوات إنشاء الدورة"
        >
          <li className="rounded-xl border border-secondary bg-secondary px-4 py-3 font-bold tabular-nums text-white">
            1. المعلومات الأساسية
          </li>
          <li className="rounded-xl border border-border bg-surface-soft px-4 py-3 font-semibold tabular-nums text-muted">
            2. المنهج وروابط CDN
          </li>
          <li className="rounded-xl border border-border bg-surface-soft px-4 py-3 font-semibold tabular-nums text-muted">
            3. المراجعة والنشر
          </li>
        </ol>

        <NewCourseForm categories={categories} />
      </div>
    </div>
  );
}
