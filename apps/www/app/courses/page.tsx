import type { Metadata } from "next";
import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import { listCategories, listCourses, RequestError } from "@/lib/api";
import { CourseCard, EmptyState, ErrorState } from "@/components/catalog";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "الدورات التدريبية",
  description:
    "تصفح برامج مركز العميد التدريبية واختر المستوى والمجال المناسب لهدفك.",
};

const LEVELS = [
  { value: "", label: "كل المستويات" },
  { value: "beginner", label: "مبتدئ" },
  { value: "intermediate", label: "متوسط" },
  { value: "advanced", label: "متقدم" },
] as const;

type SearchParams = Promise<{
  category?: string;
  level?: string;
  q?: string;
  page?: string;
}>;

function filterHref(
  sp: Awaited<SearchParams>,
  patch: Record<string, string | undefined>,
) {
  const next = { q: sp.q, category: sp.category, level: sp.level, ...patch };
  return {
    pathname: "/courses",
    query: Object.fromEntries(
      Object.entries(next).filter(([, value]) => value),
    ),
  };
}

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  let courses: Awaited<ReturnType<typeof listCourses>> = {
    items: [],
    total: 0,
  };
  let categories: Awaited<ReturnType<typeof listCategories>> = { items: [] };
  let error: string | null = null;

  try {
    [courses, categories] = await Promise.all([
      listCourses({
        category: sp.category,
        level: sp.level,
        q: sp.q,
        page,
        pageSize: 12,
      }),
      listCategories(),
    ]);
  } catch (reason) {
    error =
      reason instanceof RequestError ? reason.message : "تعذر تحميل الدورات";
  }

  const totalPages = Math.max(1, Math.ceil(courses.total / 12));
  const hasFilters = Boolean(sp.q || sp.category || sp.level);

  return (
    <>
      <PageHero
        eyebrow="كتالوج البرامج"
        title="الدورات التدريبية"
        description="ابحث في البرامج المهنية المتاحة، وقارن المستوى والمدة والرسوم قبل أن تبدأ."
      >
        <form
          action="/courses"
          method="get"
          role="search"
          className="search-shell mt-7 flex max-w-2xl flex-col !items-stretch gap-2 !p-2 sm:flex-row sm:!items-center"
        >
          {sp.category && (
            <input type="hidden" name="category" value={sp.category} />
          )}
          {sp.level && <input type="hidden" name="level" value={sp.level} />}
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">ابحث باسم الدورة</span>
            <Search
              className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              name="q"
              type="search"
              autoComplete="off"
              defaultValue={sp.q}
              placeholder="مثال: إدارة المشاريع أو اللغة الإنجليزية…"
              className="h-12 w-full rounded-xl bg-transparent pr-12 pl-4 text-base text-secondary placeholder:text-muted-foreground/80 focus:outline-none"
            />
          </label>
          <button
            className="button button-primary h-12 sm:min-w-28"
            type="submit"
          >
            بحث
          </button>
        </form>
      </PageHero>

      <section className="section-shell pt-8 md:pt-10">
        <Container className="grid items-start gap-6 lg:grid-cols-[15.5rem_minmax(0,1fr)] xl:gap-8">
          <aside
            aria-label="تصفية الدورات"
            className="flex min-w-0 flex-col gap-5 rounded-2xl border border-border bg-surface p-5 lg:sticky lg:top-24"
          >
            <h2 className="flex items-center gap-2 text-sm font-black text-secondary">
              <SlidersHorizontal
                className="h-4 w-4 text-primary"
                aria-hidden="true"
              />
              <span>تصفية النتائج</span>
            </h2>

            <div>
              <p className="mb-2.5 text-xs font-extrabold text-muted-foreground">
                المجال التدريبي
              </p>
              <div className="flex flex-wrap gap-2">
                <Link
                  aria-current={!sp.category ? "true" : undefined}
                  href={filterHref(sp, {
                    category: undefined,
                    page: undefined,
                  })}
                  className={`inline-flex min-h-11 items-center rounded-full px-4 text-xs font-bold transition-colors ${
                    !sp.category
                      ? "bg-secondary text-white"
                      : "border border-border bg-background text-muted-foreground hover:border-primary hover:text-primary-dark"
                  }`}
                >
                  كل الفئات
                </Link>
                {categories.items.map((category) => (
                  <Link
                    aria-current={
                      sp.category === category.slug ? "true" : undefined
                    }
                    key={category.slug}
                    href={filterHref(sp, {
                      category: category.slug,
                      page: undefined,
                    })}
                    className={`inline-flex min-h-11 items-center rounded-full px-4 text-xs font-bold transition-colors ${
                      sp.category === category.slug
                        ? "bg-secondary text-white"
                        : "border border-border bg-background text-muted-foreground hover:border-primary hover:text-primary-dark"
                    }`}
                  >
                    {category.nameAr}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <p className="mb-2.5 text-xs font-extrabold text-muted-foreground">
                المستوى
              </p>
              <div className="flex flex-wrap gap-2">
                {LEVELS.map((level) => (
                  <Link
                    aria-current={
                      (sp.level ?? "") === level.value ? "true" : undefined
                    }
                    key={level.label}
                    href={filterHref(sp, {
                      level: level.value || undefined,
                      page: undefined,
                    })}
                    className={`inline-flex min-h-11 items-center rounded-full px-4 text-xs font-bold transition-colors ${
                      (sp.level ?? "") === level.value
                        ? "bg-primary-light text-primary-dark"
                        : "text-muted-foreground hover:bg-surface-soft hover:text-secondary"
                    }`}
                  >
                    {level.label}
                  </Link>
                ))}
              </div>
            </div>
          </aside>

          <div className="min-w-0">
            {error ? (
              <ErrorState message={error} />
            ) : courses.items.length === 0 ? (
              <EmptyState
                title={
                  hasFilters
                    ? "لا توجد نتائج مطابقة"
                    : "لا توجد دورات منشورة بعد"
                }
                hint={
                  hasFilters
                    ? "جرّب كلمة أخرى أو أزل بعض عوامل التصفية."
                    : "ستظهر البرامج هنا فور اعتمادها."
                }
              />
            ) : (
              <>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4 break-words">
                  <p className="text-sm text-muted-foreground">
                    عرض{" "}
                    <strong className="font-black text-secondary tabular-nums">
                      {courses.items.length}
                    </strong>{" "}
                    من{" "}
                    <strong className="font-black text-secondary tabular-nums">
                      {courses.total}
                    </strong>{" "}
                    دورة
                  </p>
                  {sp.q && (
                    <p className="text-sm text-muted-foreground">
                      نتائج البحث عن:{" "}
                      <strong className="font-black text-secondary">
                        {sp.q}
                      </strong>
                    </p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {courses.items.map((course, index) => (
                    <CourseCard
                      key={course.id}
                      course={course}
                      priority={index < 3}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <nav
                    className="mt-10 flex items-center justify-center gap-3"
                    aria-label="ترقيم الصفحات"
                  >
                    {page > 1 && (
                      <Link
                        href={filterHref(sp, { page: String(page - 1) })}
                        className="button button-ghost"
                      >
                        السابق
                      </Link>
                    )}
                    <span className="rounded-xl border border-border bg-surface px-4 py-3 text-sm font-bold text-muted-foreground tabular-nums">
                      صفحة {page} من {totalPages}
                    </span>
                    {page < totalPages && (
                      <Link
                        href={filterHref(sp, { page: String(page + 1) })}
                        className="button button-secondary"
                      >
                        التالي
                      </Link>
                    )}
                  </nav>
                )}
              </>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
