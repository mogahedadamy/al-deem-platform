// إدارة المستخدمين والأدوار — system_admin فقط.
import { auth } from "@/auth";
import Link from "next/link";
import { ShieldCheckIcon, UserIcon, UsersIcon } from "@/components/icons";
import { RoleActions } from "./client";
import { InviteStaff } from "./invite-staff";

export const metadata = { title: "المستخدمون" };

type User = {
  id: string;
  fullName: string;
  email: string;
  status: string;
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001/v1";

// التسمية العربية للأدوار (من packages/ui ROLE_LABELS_AR)
const ROLES: { key: string; label: string }[] = [
  { key: "student", label: "طالب" },
  { key: "instructor", label: "مدرب" },
  { key: "content_reviewer", label: "مراجع محتوى" },
  { key: "finance_officer", label: "موظف مالي" },
  { key: "support_agent", label: "دعم فني" },
  { key: "erp_staff", label: "موظف إداري" },
  { key: "erp_manager", label: "مدير إداري" },
  { key: "system_admin", label: "مدير النظام" },
];

async function fetchUsers(token: string, page: number) {
  const res = await fetch(`${API_BASE}/admin/users?page=${page}&pageSize=20`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json() as Promise<{ items: User[]; total: number }>;
}

async function fetchUserRoles(token: string, userId: string) {
  const res = await fetch(`${API_BASE}/admin/users/${userId}/roles`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) return [];
  const d = (await res.json()) as { roles?: string[] };
  return d.roles ?? [];
}

export default async function UsersPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const query = await searchParams;
  const requestedPage = Array.isArray(query.page) ? query.page[0] : query.page;
  const page = Math.max(1, Number.parseInt(requestedPage ?? "1", 10) || 1);
  const session = await auth();
  const token = (session as { accessToken?: string } | null)?.accessToken;

  if (!token) {
    return (
      <div className="app-page flex flex-1 items-center justify-center">
        <div className="app-card w-full max-w-md p-6 text-center">
          <ShieldCheckIcon className="mx-auto mb-3 h-8 w-8 text-primary-dark" />
          <h1 className="text-lg font-black text-secondary">سجّل الدخول أولًا</h1>
        </div>
      </div>
    );
  }

  const data = await fetchUsers(token, page);
  if (!data) {
    return (
      <div className="app-page flex flex-1 items-center justify-center">
        <div className="app-card w-full max-w-md p-6 text-center">
          <ShieldCheckIcon className="mx-auto mb-3 h-8 w-8 text-primary-dark" />
          <h1 className="text-lg font-black text-secondary">المستخدمون</h1>
          <p className="mt-2 text-sm leading-7 text-muted">
            إدارة المستخدمين لمدير النظام فقط.
          </p>
        </div>
      </div>
    );
  }

  // أدوار كل مستخدم (متوازٍ)
  const rolesByUser = new Map<string, string[]>();
  await Promise.all(
    data.items.map(async (u) => {
      rolesByUser.set(u.id, await fetchUserRoles(token, u.id));
    }),
  );
  const totalPages = Math.max(1, Math.ceil(data.total / 20));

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
            <span className="font-semibold text-secondary">المستخدمون</span>
          </nav>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="app-kicker">إدارة الوصول</p>
              <h1 className="app-title">المستخدمون</h1>
              <p className="app-description">
                إدارة أدوار الفريق والدعوات — كل تغيير يُسجَّل في سجل التدقيق.
              </p>
            </div>
            <span className="app-badge shrink-0 self-start border border-primary/30 bg-primary-light text-secondary tabular-nums sm:self-end">
              <UsersIcon className="h-3.5 w-3.5 text-primary-dark" />
              {data.total.toLocaleString("ar-EG")} مستخدم
            </span>
          </div>
          <div className="mt-5">
            <InviteStaff roles={ROLES} />
          </div>
        </div>
      </header>

      <div className="app-page flex-1">
        <ul className="space-y-3 lg:hidden" aria-label="المستخدمون وأدوارهم">
          {data.items.map((u) => (
            <li key={u.id} className="app-card p-4">
              <div className="mb-3 flex items-start gap-3 border-b border-border pb-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-soft text-secondary">
                  <UserIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-secondary">
                    {u.fullName || "—"}
                  </p>
                  <p
                    className="mt-0.5 break-all text-xs text-muted tabular-nums"
                    dir="ltr"
                    translate="no"
                  >
                    {u.email || "—"}
                  </p>
                </div>
              </div>
              <RoleActions
                userId={u.id}
                current={rolesByUser.get(u.id) ?? []}
                roles={ROLES}
              />
            </li>
          ))}
        </ul>

        <p className="app-table-hint hidden lg:block" id="users-table-hint">
          يمكن تمرير الجدول أفقياً عند ضيق الشاشة، وتبقى هوية المستخدم في العمود الأول.
        </p>
        <div
          className="app-table-wrap hidden lg:block"
          tabIndex={0}
          role="region"
          aria-label="المستخدمون وأدوارهم"
          aria-describedby="users-table-hint"
        >
          <table className="min-w-[760px] text-sm">
            <caption className="sr-only">
              قائمة المستخدمين مع البريد والأدوار الحالية وإجراءات تعديلها
            </caption>
            <thead>
              <tr className="text-right">
                <th scope="col">الاسم</th>
                <th scope="col">البريد الإلكتروني</th>
                <th scope="col">الأدوار</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((u) => (
                <tr key={u.id} className="align-top">
                  <td className="font-bold text-secondary">
                    {u.fullName || "—"}
                  </td>
                  <td
                    className="text-muted tabular-nums"
                    dir="ltr"
                    translate="no"
                  >
                    {u.email || "—"}
                  </td>
                  <td>
                    <RoleActions
                      userId={u.id}
                      current={rolesByUser.get(u.id) ?? []}
                      roles={ROLES}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <nav
          className="mt-6 flex flex-wrap items-center justify-between gap-3"
          aria-label="ترقيم المستخدمين"
        >
          <span className="text-sm font-medium text-muted tabular-nums">
            الصفحة {page} من {totalPages}
          </span>
          <div className="flex gap-2">
            {page > 1 ? (
              <Link
                href={`/users?page=${page - 1}`}
                className="app-button app-button-outline min-h-11"
              >
                السابق
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className="app-button app-button-outline min-h-11 cursor-not-allowed opacity-50"
              >
                السابق
              </span>
            )}
            {page < totalPages ? (
              <Link
                href={`/users?page=${page + 1}`}
                className="app-button app-button-outline min-h-11"
              >
                التالي
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className="app-button app-button-outline min-h-11 cursor-not-allowed opacity-50"
              >
                التالي
              </span>
            )}
          </div>
        </nav>
      </div>
    </div>
  );
}
