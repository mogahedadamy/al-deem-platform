import { auth } from "@/auth";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { AlertTriangleIcon } from "@/components/icons";
import type { InstructorEditableCourse } from "@/components/instructor/course-details-form";
import type { InstructorOutline } from "@/components/instructor/curriculum-editor";
import { CourseBuilder } from "./course-builder";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001/v1";
type Params = Promise<{ id: string }>;

const STATUS_META: Record<string, { label: string; style: string }> = {
  draft: {
    label: "مسودة",
    style: "border-border bg-surface-soft text-secondary",
  },
  pending_review: {
    label: "بانتظار المراجعة",
    style: "border-amber-200 bg-amber-50 text-amber-800",
  },
  published: {
    label: "منشورة",
    style: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
  archived: {
    label: "مؤرشفة",
    style: "border-border bg-surface-soft text-muted",
  },
};

export const metadata = { title: "بناء الدورة" };

export default async function EditCoursePage({ params }: { params: Params }) {
  const { id } = await params;
  const session = await auth();
  if (!session) redirect(`/login?callbackUrl=/instructor/courses/${id}/edit`);
  const token = (session as { accessToken?: string }).accessToken;
  if (!token) redirect("/login");

  const headers = { Authorization: `Bearer ${token}` };
  const [coursesResponse, outlineResponse] = await Promise.all([
    fetch(`${API_BASE}/me/courses`, { headers, cache: "no-store" }),
    fetch(`${API_BASE}/courses/${encodeURIComponent(id)}/outline`, {
      headers,
      cache: "no-store",
    }),
  ]);

  if (coursesResponse.status === 403 || outlineResponse.status === 403) {
    redirect("/dashboard");
  }
  if (!coursesResponse.ok || !outlineResponse.ok) notFound();

  const courses = (await coursesResponse.json()) as {
    items: InstructorEditableCourse[];
  };
  const course = courses.items.find((item) => item.id === id);
  if (!course) notFound();

  const outline = (await outlineResponse.json()) as InstructorOutline;
  const statusMeta = STATUS_META[course.status] ?? {
    label: course.status,
    style: "border-border bg-surface-soft text-secondary",
  };

  return (
    <div className="flex flex-1 flex-col">
      <header className="app-header-band">
        <div className="app-container max-w-5xl py-8">
          <nav className="mb-3 text-sm text-muted" aria-label="مسار التنقل">
            <Link
              href="/dashboard"
              className="inline-flex min-h-11 items-center font-bold transition-colors hover:text-primary-dark"
            >
              لوحة التحكم
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-secondary">
              بناء الدورة
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            <p className="app-kicker">مساحة المدرب · بناء الدورة</p>
            <span
              className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-bold ${statusMeta.style}`}
            >
              {statusMeta.label}
            </span>
          </div>

          <h1 className="app-title mt-1">{course.title}</h1>

          {course.reviewNotes && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
              <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <p>
                <strong className="font-bold">ملاحظات المراجعة:</strong>{" "}
                {course.reviewNotes}
              </p>
            </div>
          )}
        </div>
      </header>

      <div className="app-page max-w-5xl flex-1">
        <CourseBuilder course={course} outline={outline} />
      </div>
    </div>
  );
}
