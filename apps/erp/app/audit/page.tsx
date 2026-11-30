import Link from "next/link";
import { auth } from "@/auth";
import {
  AlertTriangleIcon,
  ClockIcon,
  ShieldCheckIcon,
} from "@/components/icons";

export const metadata = { title: "سجل التدقيق" };

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001/v1";

type Item = {
  id: string;
  actorName: string;
  action: string;
  resourceType: string;
  resourceId?: string | null;
  createdAt: string;
};

const actionLabel: Record<string, string> = {
  "staff.invited": "دعوة موظف",
  "role.assigned": "إسناد دور",
  "role.removed": "إزالة دور",
  "profile.updated": "تحديث ملف",
  "course.published": "نشر دورة",
  "course.rejected": "رفض دورة",
  "payment.approved": "اعتماد دفعة",
  "payment.rejected": "رفض دفعة",
};

function actionBadgeClass(action: string): string {
  if (action.includes("published") || action.includes("approved")) {
    return "border border-emerald-200 bg-emerald-50 text-emerald-800";
  }
  if (action.includes("rejected") || action.includes("removed")) {
    return "border border-red-200 bg-red-50 text-red-800";
  }
  return "border border-primary/30 bg-primary-light text-primary-dark";
}

export default async function AuditPage() {
  const session = await auth();
  const token = (session as { accessToken?: string } | null)?.accessToken;
  const response = token
    ? await fetch(`${API_BASE}/admin/audit-logs?pageSize=50`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      }).catch(() => null)
    : null;
  const data = response?.ok
    ? ((await response.json()) as { items: Item[]; total: number })
    : null;

  return (
    <div className="flex flex-1 flex-col">
      <header className="app-header-band">
        <div className="app-container py-7 sm:py-8">
          <nav
            className="mb-3 flex flex-wrap items-center gap-2 text-sm text-muted"
            aria-label="مسار التنقل"
          >
            <Link href="/" className="transition-colors hover:text-primary-dark">
              الرئيسية
            </Link>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <span className="font-semibold text-secondary">سجل التدقيق</span>
          </nav>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="app-kicker">الأمان والحوكمة</p>
              <h1 className="app-title">سجل العمليات الحساسة</h1>
              <p className="app-description">
                مراجعة أحدث تغييرات الأدوار والدعوات والمحتوى والمدفوعات. هذه المساحة متاحة لمدير النظام فقط.
              </p>
            </div>
            {data && (
              <span className="app-badge shrink-0 self-start border border-primary/30 bg-primary-light text-secondary tabular-nums sm:self-end">
                <ShieldCheckIcon className="h-3.5 w-3.5 text-primary-dark" />
                {data.total.toLocaleString("ar-EG")} عملية
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="app-page flex-1">
        {!data ? (
          <div className="app-alert border-amber-200 bg-amber-50 text-amber-900">
            <AlertTriangleIcon className="mx-auto mb-2.5 h-7 w-7 text-amber-700" />
            <p className="font-black">تعذر تحميل سجل التدقيق</p>
            <p className="mt-1.5 text-sm">
              تأكد من صلاحيات الحساب أو حاول لاحقاً.
            </p>
          </div>
        ) : data.items.length === 0 ? (
          <div className="app-empty">
            <ShieldCheckIcon className="mx-auto mb-3 h-8 w-8 text-muted" />
            <p className="font-bold text-secondary">لا عمليات مسجلة بعد</p>
          </div>
        ) : (
          <>
            <ul
              className="space-y-3 lg:hidden"
              aria-label="سجل العمليات الحساسة"
            >
              {data.items.map((item) => (
                <li key={item.id} className="app-card p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`app-badge ${actionBadgeClass(item.action)}`}
                    >
                      {actionLabel[item.action] ?? item.action}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                      <ClockIcon className="h-3.5 w-3.5 shrink-0 text-muted" />
                      <time dateTime={item.createdAt} className="tabular-nums">
                        {new Date(item.createdAt).toLocaleString("ar-EG", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </time>
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm font-bold text-secondary">
                    {item.actorName || "النظام"}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span>{item.resourceType}</span>
                    {item.resourceId && (
                      <code
                        dir="ltr"
                        translate="no"
                        className="break-all rounded-md border border-border bg-surface-soft px-2 py-0.5 font-mono text-secondary tabular-nums"
                      >
                        {item.resourceId}
                      </code>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <p className="app-table-hint hidden lg:block" id="audit-table-hint">
              يمكن تمرير الجدول أفقياً عند ضيق الشاشة، مع بقاء هوية المنفذ ظاهرة.
            </p>
            <div
              className="app-table-wrap hidden lg:block"
              tabIndex={0}
              role="region"
              aria-label="سجل العمليات الحساسة"
              aria-describedby="audit-table-hint"
            >
              <table>
                <caption className="sr-only">
                  أحدث العمليات الحساسة مرتبة من الأحدث
                </caption>
                <thead>
                  <tr>
                    <th scope="col">المنفذ</th>
                    <th scope="col">العملية</th>
                    <th scope="col">الوقت</th>
                    <th scope="col">المورد</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((item) => (
                    <tr key={item.id}>
                      <td className="font-bold text-secondary">
                        {item.actorName || "النظام"}
                      </td>
                      <td>
                        <span
                          className={`app-badge ${actionBadgeClass(item.action)}`}
                        >
                          {actionLabel[item.action] ?? item.action}
                        </span>
                      </td>
                      <td className="whitespace-nowrap text-xs text-muted">
                        <time dateTime={item.createdAt} className="tabular-nums">
                          {new Date(item.createdAt).toLocaleString("ar-EG", {
                            dateStyle: "medium",
                            timeStyle: "short",
                          })}
                        </time>
                      </td>
                      <td className="text-xs text-muted">
                        <div className="flex flex-wrap items-center gap-2">
                          <span>{item.resourceType}</span>
                          {item.resourceId && (
                            <code
                              dir="ltr"
                              translate="no"
                              className="rounded-md border border-border bg-surface-soft px-2 py-0.5 font-mono text-secondary tabular-nums"
                            >
                              {item.resourceId}
                            </code>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
