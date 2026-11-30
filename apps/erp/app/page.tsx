import Link from "next/link";
import { auth } from "@/auth";
import {
  AlertTriangleIcon,
  ArrowLeftIcon,
  AwardIcon,
  BarChartIcon,
  BookOpenIcon,
  CreditCardIcon,
  InboxIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "@/components/icons";

export const metadata = { title: "الرئيسية" };

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001/v1";

const ROLE_LABELS_AR: Record<string, string> = {
  system_admin: "مدير النظام",
  erp_manager: "مدير إداري",
  erp_staff: "موظف إداري",
  finance_officer: "موظف مالي",
  content_reviewer: "مراجع محتوى",
  support_agent: "دعم فني",
  instructor: "مدرب",
  student: "طالب",
};

const WORKSPACES = [
  {
    href: "/review",
    kicker: "المحتوى التدريبي",
    title: "مراجعة المحتوى",
    description: "الدورات المرسلة للمراجعة — نشر أو رفض مع ملاحظات.",
    roles: ["content_reviewer", "system_admin"],
  },
  {
    href: "/users",
    kicker: "إدارة الوصول",
    title: "المستخدمون",
    description: "إدارة الحسابات والأدوار والصلاحيات.",
    roles: ["system_admin"],
  },
  {
    href: "/audit",
    kicker: "الرقابة والامتثال",
    title: "سجل التدقيق",
    description: "مراجعة العمليات الحساسة والدعوات وتغييرات الصلاحيات.",
    roles: ["system_admin"],
  },
  {
    href: "/finance",
    kicker: "العمليات المالية",
    title: "المالية",
    description: "مراجعة الدفعات والتسجيلات واعتمادها.",
    roles: ["finance_officer", "system_admin"],
  },
  {
    href: "/reports",
    kicker: "مؤشرات الأداء",
    title: "التقارير",
    description: "دورات، تسجيلات، إيراد معتمد وشهادات.",
    roles: ["erp_staff", "erp_manager", "system_admin"],
  },
  {
    href: "/papers",
    kicker: "إصدار الشهادات",
    title: "النسخ الورقية",
    description: "طلبات الشهادات: اعتماد، طباعة وتسليم.",
    roles: ["erp_staff", "erp_manager", "system_admin"],
  },
  {
    href: "/leads",
    kicker: "خدمة المتدربين",
    title: "الدعم والاستفسارات",
    description: "متابعة رسائل الموقع، مساعدة العملاء، وتأهيل طلبات التسجيل.",
    roles: ["support_agent", "system_admin"],
  },
] as const;

function WorkspaceIcon({ href }: { href: string }) {
  const iconClass = "h-5 w-5 text-primary-dark";
  switch (href) {
    case "/review":
      return <BookOpenIcon className={iconClass} />;
    case "/users":
      return <UsersIcon className={iconClass} />;
    case "/audit":
      return <ShieldCheckIcon className={iconClass} />;
    case "/finance":
      return <CreditCardIcon className={iconClass} />;
    case "/reports":
      return <BarChartIcon className={iconClass} />;
    case "/papers":
      return <AwardIcon className={iconClass} />;
    default:
      return <InboxIcon className={iconClass} />;
  }
}

export default async function ErpHome() {
  const session = await auth();
  if (!session?.user) {
    return (
      <div className="app-page flex flex-1 items-center justify-center text-center">
        <div className="app-empty max-w-md">
          <p className="font-bold text-secondary">الجلسة غير نشطة</p>
        </div>
      </div>
    );
  }

  const token = (session as { accessToken?: string }).accessToken;
  let roles: string[] = [];
  let apiError = false;

  if (token) {
    try {
      const response = await fetch(`${API_BASE}/me`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      if (response.ok) {
        roles = ((await response.json()) as { roles?: string[] }).roles ?? [];
      } else {
        apiError = true;
      }
    } catch {
      apiError = true;
    }
  } else {
    apiError = true;
  }

  const available = WORKSPACES.filter((workspace) =>
    workspace.roles.some((role) => roles.includes(role)),
  );
  const roleBadges = roles
    .map((role) => ROLE_LABELS_AR[role])
    .filter((label): label is string => Boolean(label));

  return (
    <div className="flex flex-1 flex-col">
      <header className="app-header-band">
        <div className="app-container py-7 sm:py-9">
          <p className="app-kicker">النظام الإداري</p>
          <h1 className="app-title">مرحبًا، {session.user.name ?? "موظف الإدارة"}</h1>
          <p className="app-description">
            تظهر مساحات العمل المتاحة حسب صلاحيات حسابك. اختر مساحة عمل للمتابعة دون تشتيت.
          </p>
          {!apiError && roleBadges.length > 0 && (
            <div
              className="mt-4 flex flex-wrap items-center gap-2"
              aria-label="الأدوار النشطة"
            >
              {roleBadges.map((label) => (
                <span key={label} className="app-badge">
                  <ShieldCheckIcon className="h-3.5 w-3.5 text-primary-dark" />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="app-page flex-1">
        {apiError ? (
          <div
            className="app-alert border-danger/25 bg-danger-soft text-danger"
            role="alert"
          >
            <span className="mx-auto grid h-11 w-11 place-items-center rounded-[var(--radius-md)] border border-danger/20 bg-surface text-danger">
              <AlertTriangleIcon className="h-5 w-5" />
            </span>
            <p className="mt-3 font-black text-secondary">تعذر التحقق من صلاحيات حسابك</p>
            <p className="mt-1.5 text-sm text-danger">
              أعد تسجيل الدخول، وإن استمرت المشكلة تواصل مع مدير النظام.
            </p>
          </div>
        ) : available.length === 0 ? (
          <div className="app-empty border-primary/35 bg-primary-light/50 text-secondary">
            <p className="font-black">لا توجد مساحة إدارية مخصصة لهذا الحساب</p>
            <p className="mt-2 text-sm text-muted">
              تواصل مع مدير النظام لإسناد الدور التشغيلي المناسب لحسابك.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 max-sm:gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {available.map((workspace) => (
              <Link
                key={workspace.href}
                href={workspace.href}
                className="app-card app-card-interactive group flex min-h-44 flex-col p-5 max-sm:min-h-0 max-sm:p-4 sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="app-kicker">{workspace.kicker}</span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[var(--radius-md)] border border-border bg-surface-soft">
                    <WorkspaceIcon href={workspace.href} />
                  </span>
                </div>
                <h2 className="mt-3.5 text-lg font-black text-secondary">
                  {workspace.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-7 text-muted">
                  {workspace.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs font-extrabold text-primary-dark">
                  <span>الدخول إلى المساحة</span>
                  <ArrowLeftIcon className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
