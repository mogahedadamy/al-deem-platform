import Image from "next/image";
import Link from "next/link";
import { auth, signOut } from "@/auth";
import { LogOutIcon, SettingsIcon, UserIcon } from "@/components/icons";
import {
  ErpDesktopNavigation,
  ErpMobileNavigation,
  type ErpNavItem,
} from "./mobile-navigation";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001/v1";
const IDENTITY_ACCOUNT_URL = `${process.env.AUTH_ZITADEL_ISSUER ?? "http://localhost:8091"}/ui/console/users/me`;

const NAV = [
  { href: "/", label: "الرئيسية", roles: ["content_reviewer", "finance_officer", "support_agent", "erp_staff", "erp_manager", "system_admin"] },
  { href: "/review", label: "المحتوى", roles: ["content_reviewer", "system_admin"] },
  { href: "/finance", label: "المالية", roles: ["finance_officer", "system_admin"] },
  { href: "/papers", label: "الشهادات الورقية", roles: ["erp_staff", "erp_manager", "system_admin"] },
  { href: "/reports", label: "التقارير", roles: ["erp_staff", "erp_manager", "system_admin"] },
  { href: "/users", label: "المستخدمون", roles: ["system_admin"] },
  { href: "/audit", label: "سجل التدقيق", roles: ["system_admin"] },
  { href: "/leads", label: "الدعم والاستفسارات", roles: ["support_agent", "system_admin"] },
] as const;

async function availableNavigation(token?: string): Promise<ErpNavItem[]> {
  if (!token) return [];
  const response = await fetch(`${API_BASE}/me`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  }).catch(() => null);
  if (!response?.ok) return [];
  const roles = ((await response.json()) as { roles?: string[] }).roles ?? [];
  return NAV.filter((item) => item.roles.some((role) => roles.includes(role))).map(
    ({ href, label }) => ({ href, label }),
  );
}

function ErpFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="app-container flex flex-col gap-2 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>
          © <span className="tabular-nums">{year}</span> مركز العميد للتدريب — نظام العمليات الداخلية
        </span>
        <span className="font-semibold text-secondary/80">
          كل إجراء حساس مسجّل في سجل التدقيق للمراجعة
        </span>
      </div>
    </footer>
  );
}

export async function ErpShell({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session) {
    return (
      <div className="flex min-h-screen flex-col">
        <main id="main-content" className="flex flex-1 flex-col" tabIndex={-1}>
          {children}
        </main>
        <ErpFooter />
      </div>
    );
  }

  const token = (session as { accessToken?: string }).accessToken;
  const nav = await availableNavigation(token);
  const operatorName = session.user?.name ?? "موظف الإدارة";

  return (
    <div className="flex min-h-screen flex-col">
      <header className="erp-topbar bg-background/95 border-b border-border backdrop-blur-md">
        <div className="app-container flex h-full items-center justify-between gap-3">
          <Link
            href="/"
            className="flex min-h-11 min-w-0 items-center gap-3"
            aria-label="النظام الإداري — الرئيسية"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[var(--radius-md)] border border-border bg-surface p-1 shadow-[var(--shadow-xs)]">
              <Image src="/brand/logo.webp" width={36} height={36} alt="" priority />
            </span>
            <span className="min-w-0">
              <strong className="block truncate text-sm font-extrabold text-secondary sm:text-base">
                نظام العميد الإداري
              </strong>
              <small
                translate="no"
                className="hidden text-[0.7rem] font-semibold tracking-wide text-muted sm:block"
              >
                Alameed Operations
              </small>
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <span
              className="hidden min-h-11 max-w-52 items-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-xs font-extrabold text-secondary shadow-[var(--shadow-xs)] lg:flex"
              title={session.user?.email ?? operatorName}
            >
              <UserIcon className="h-4 w-4 shrink-0 text-primary-dark" />
              <span translate="no" className="truncate">
                {operatorName}
              </span>
            </span>

            <a
              href={IDENTITY_ACCOUNT_URL}
              className="hidden min-h-11 items-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface px-3.5 text-sm font-bold text-secondary transition-colors duration-150 hover:border-border-strong hover:bg-surface-soft md:inline-flex"
            >
              <SettingsIcon className="h-4 w-4 shrink-0 text-muted" />
              <span>الحساب وكلمة المرور</span>
            </a>

            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/login" });
              }}
            >
              <button
                type="submit"
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm font-bold text-secondary transition-colors duration-150 hover:border-border-strong hover:bg-surface-soft sm:px-3.5"
              >
                <LogOutIcon className="h-4 w-4 shrink-0 text-muted" />
                <span>تسجيل الخروج</span>
              </button>
            </form>

            <ErpMobileNavigation
              items={nav}
              accountHref={IDENTITY_ACCOUNT_URL}
              userName={session.user?.name}
              userEmail={session.user?.email}
            />
          </div>
        </div>
      </header>

      <div className="erp-frame">
        <ErpDesktopNavigation items={nav} />
        <div className="flex min-w-0 flex-1 flex-col">
          <main id="main-content" className="flex flex-1 flex-col" tabIndex={-1}>
            {children}
          </main>
          <ErpFooter />
        </div>
      </div>
    </div>
  );
}
