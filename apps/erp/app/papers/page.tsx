// النسخ الورقية — قائمة انتظار الطلبات وتقديم الحالات.
import { auth } from "@/auth";
import Link from "next/link";
import {
  AlertTriangleIcon,
  ArrowLeftIcon,
  AwardIcon,
  CheckCircleIcon,
  ClockIcon,
  ShieldCheckIcon,
} from "@/components/icons";
import { PaperAdvance } from "./client";

export const metadata = { title: "النسخ الورقية" };

type PaperRequest = {
  id: string;
  certificateId: string;
  status: string;
  deliveryAddress: string;
  deliveryPhone: string;
  createdAt: string;
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001/v1";

const NEXT_STATUS: Record<string, string> = {
  pending: "approved",
  approved: "printed",
  printed: "delivered",
};

const NEXT_LABEL: Record<string, string> = {
  approved: "اعتماد الطلب",
  printed: "تمت الطباعة",
  delivered: "تم التسليم",
};

const STAGE_META: Record<string, { label: string; badgeClass: string }> = {
  pending: {
    label: "قيد المعالجة",
    badgeClass: "border border-primary/30 bg-primary-light text-primary-dark",
  },
  approved: {
    label: "معتمدة",
    badgeClass: "border border-sky-200 bg-sky-50 text-sky-800",
  },
  printed: {
    label: "مطبوعة",
    badgeClass: "border border-emerald-200 bg-emerald-50 text-emerald-800",
  },
};

const LIFECYCLE_STAGES = ["قيد المعالجة", "معتمدة", "مطبوعة", "مُسلّمة"];

export default async function PapersPage() {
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

  // كل الحالات — نجلب pending وapproved وprinted
  const statuses = ["pending", "approved", "printed"];
  const groups = await Promise.all(
    statuses.map(async (st) => {
      const res = await fetch(
        `${API_BASE}/erp/paper-requests?status=${st}&pageSize=50`,
        { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" },
      );
      if (!res.ok) {
        return { st, items: [] as PaperRequest[], total: 0, status: res.status };
      }
      const d = (await res.json()) as { items: PaperRequest[]; total: number };
      return { st, items: d.items, total: d.total, status: res.status };
    }),
  );

  const failed = groups.find((group) => group.status >= 400);
  if (failed) {
    return (
      <div className="app-page flex flex-1 items-center justify-center">
        <div className="app-card w-full max-w-md p-6 text-center">
          <AlertTriangleIcon className="mx-auto mb-3 h-8 w-8 text-primary-dark" />
          <h1 className="text-xl font-black text-secondary">
            تعذر تحميل طلبات الشهادات
          </h1>
          <p className="mt-2 text-sm leading-7 text-muted">
            {failed.status === 403
              ? "لا تملك صلاحية إدارة الطلبات الورقية."
              : "حدث خطأ في الاتصال بالخدمة. حاول لاحقًا."}
          </p>
          <Link
            href="/"
            className="app-button app-button-outline mt-5 min-h-11"
          >
            العودة للرئيسية
          </Link>
        </div>
      </div>
    );
  }

  const activeTotal = groups.reduce((sum, g) => sum + g.total, 0);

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
            <span className="font-semibold text-secondary">النسخ الورقية</span>
          </nav>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="app-kicker">التسليم والتشغيل</p>
              <h1 className="app-title">طلبات الشهادات الورقية</h1>
              <ol
                className="mt-3 flex flex-wrap items-center gap-2 text-xs font-bold text-secondary"
                aria-label="دورة حياة الطلب"
              >
                {LIFECYCLE_STAGES.map((stage, index) => (
                  <li key={stage} className="inline-flex items-center gap-2">
                    <span className="rounded-lg border border-border bg-surface-soft px-2.5 py-1">
                      {stage}
                    </span>
                    {index < LIFECYCLE_STAGES.length - 1 && (
                      <ArrowLeftIcon className="h-3.5 w-3.5 text-muted" />
                    )}
                  </li>
                ))}
              </ol>
            </div>
            <span className="app-badge shrink-0 self-start border border-primary/30 bg-primary-light text-secondary tabular-nums sm:self-end">
              <AwardIcon className="h-3.5 w-3.5 text-primary-dark" />
              {activeTotal.toLocaleString("ar-EG")} طلب نشط
            </span>
          </div>
        </div>
      </header>

      <div className="app-page flex-1">
        {groups.every((g) => g.items.length === 0) ? (
          <div className="app-empty">
            <CheckCircleIcon className="mx-auto mb-3 h-8 w-8 text-success" />
            <p className="font-bold text-secondary">لا طلبات حاليًا</p>
          </div>
        ) : (
          <div className="space-y-8">
            {groups.map((g) => {
              if (g.items.length === 0) return null;
              const stage = STAGE_META[g.st] ?? {
                label: g.st,
                badgeClass: "border border-border bg-surface-soft text-secondary",
              };
              return (
                <section key={g.st} aria-labelledby={`paper-stage-${g.st}`}>
                  <div className="mb-3 flex items-center gap-3">
                    <h2
                      id={`paper-stage-${g.st}`}
                      className="text-base font-black text-secondary"
                    >
                      {stage.label}
                    </h2>
                    <span
                      className={`app-badge tabular-nums ${stage.badgeClass}`}
                    >
                      {g.total.toLocaleString("ar-EG")}
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {g.items.map((p) => {
                      const nextStatus = NEXT_STATUS[p.status];
                      const nextLabel =
                        (nextStatus && NEXT_LABEL[nextStatus]) || "تقديم";
                      return (
                        <li
                          key={p.id}
                          className="app-card flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between"
                        >
                          <div className="min-w-0 space-y-2">
                            <p
                              className="font-bold leading-7 text-secondary"
                              dir="rtl"
                            >
                              {p.deliveryAddress}
                            </p>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted">
                              <span
                                dir="ltr"
                                translate="no"
                                className="rounded-md border border-border bg-surface-soft px-2 py-0.5 font-mono font-semibold text-secondary tabular-nums"
                              >
                                {p.deliveryPhone}
                              </span>
                              {p.createdAt && (
                                <span className="inline-flex items-center gap-1.5">
                                  <ClockIcon className="h-3.5 w-3.5 shrink-0 text-muted" />
                                  <time
                                    dateTime={p.createdAt}
                                    className="tabular-nums"
                                  >
                                    {new Date(p.createdAt).toLocaleDateString(
                                      "ar-EG",
                                      { dateStyle: "medium" },
                                    )}
                                  </time>
                                </span>
                              )}
                            </div>
                          </div>
                          {nextStatus && (
                            <PaperAdvance
                              requestId={p.id}
                              nextStatus={nextStatus}
                              nextLabel={nextLabel}
                            />
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
