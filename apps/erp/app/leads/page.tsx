// إدارة الدعم والاستفسارات — support_agent أو system_admin.
// الاستفسارات من نموذج "تواصل معنا" في الموقع العام.
import { auth } from "@/auth";
import Link from "next/link";
import {
  ClockIcon,
  InboxIcon,
  ShieldCheckIcon,
} from "@/components/icons";
import { LeadActions } from "./client";

export const metadata = { title: "الاستفسارات" };

type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  source: string;
  status: string;
  notes: string;
  createdAt: string;
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001/v1";

export const STATUS_LABEL: Record<string, string> = {
  new: "جديد",
  contacted: "تم التواصل",
  qualified: "مؤهّل",
  converted: "محوّل",
  lost: "مفقود",
};

export const STATUS_STYLE: Record<string, string> = {
  new: "border border-primary/30 bg-primary-light text-primary-dark",
  contacted: "border border-amber-200 bg-amber-50 text-amber-800",
  qualified: "border border-sky-200 bg-sky-50 text-sky-800",
  converted: "border border-emerald-200 bg-emerald-50 text-emerald-800",
  lost: "border border-border bg-surface-soft text-muted",
};

// التحولات المسموحة (state machine خادمي)
export const NEXT_STATUSES: Record<string, { value: string; label: string }[]> =
  {
    new: [
      { value: "contacted", label: "تم التواصل" },
      { value: "qualified", label: "مؤهّل" },
      { value: "lost", label: "مفقود" },
    ],
    contacted: [
      { value: "qualified", label: "مؤهّل" },
      { value: "lost", label: "مفقود" },
    ],
    qualified: [
      { value: "converted", label: "محوّل" },
      { value: "lost", label: "مفقود" },
    ],
  };

export default async function LeadsPage() {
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

  const res = await fetch(`${API_BASE}/erp/leads?limit=50`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) {
    return (
      <div className="app-page flex flex-1 items-center justify-center">
        <div className="app-card w-full max-w-md p-6 text-center">
          <ShieldCheckIcon className="mx-auto mb-3 h-8 w-8 text-primary-dark" />
          <h1 className="text-lg font-black text-secondary">الاستفسارات</h1>
          <p className="mt-2 text-sm leading-7 text-muted">
            هذه المساحة متاحة لفريق الدعم ومدير النظام فقط.
          </p>
        </div>
      </div>
    );
  }

  const data = (await res.json()) as { items: Lead[]; total: number };
  const counts = data.items.reduce(
    (acc, l) => {
      acc[l.status] = (acc[l.status] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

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
            <span className="font-semibold text-secondary">الاستفسارات</span>
          </nav>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="app-kicker">علاقات العملاء</p>
              <h1 className="app-title">الاستفسارات</h1>
              <p className="app-description">
                من نموذج «تواصل معنا» — تابعها وحوّلها إلى تسجيلات.
              </p>
            </div>
            <span className="app-badge shrink-0 self-start border border-primary/30 bg-primary-light text-secondary tabular-nums sm:self-end">
              <InboxIcon className="h-3.5 w-3.5 text-primary-dark" />
              {data.total.toLocaleString("ar-EG")} استفسار
            </span>
          </div>
          {data.total > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {Object.entries(counts).map(([st, n]) => (
                <span
                  key={st}
                  className={`app-badge tabular-nums ${
                    STATUS_STYLE[st] ?? "border border-border text-muted"
                  }`}
                >
                  {STATUS_LABEL[st] ?? st}: {n}
                </span>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="app-page flex-1">
        {data.items.length === 0 ? (
          <div className="app-empty">
            <InboxIcon className="mx-auto mb-3 h-8 w-8 text-muted" />
            <p className="font-bold text-secondary">لا استفسارات بعد</p>
            <p className="mt-1 text-sm text-muted">
              ستظهر هنا رسائل نموذج «تواصل معنا» فور وصولها.
            </p>
          </div>
        ) : (
          <ul className="space-y-4">
            {data.items.map((l) => (
              <li key={l.id} className="app-card p-5 sm:p-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-base font-black text-secondary">
                        {l.name}
                      </h2>
                      <span
                        className={`app-badge ${
                          STATUS_STYLE[l.status] ??
                          "border border-border text-muted"
                        }`}
                      >
                        {STATUS_LABEL[l.status] ?? l.status}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                        <ClockIcon className="h-3.5 w-3.5 shrink-0 text-muted" />
                        <time dateTime={l.createdAt} className="tabular-nums">
                          {new Date(l.createdAt).toLocaleDateString("ar-EG", {
                            dateStyle: "medium",
                          })}
                        </time>
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                      <span className="font-semibold text-foreground">
                        {l.subject}
                      </span>
                      <span aria-hidden="true" className="text-border">
                        ·
                      </span>
                      <span
                        dir="ltr"
                        translate="no"
                        className="break-all text-xs tabular-nums"
                      >
                        {l.email}
                      </span>
                      {l.phone && (
                        <>
                          <span aria-hidden="true" className="text-border">
                            ·
                          </span>
                          <span
                            dir="ltr"
                            translate="no"
                            className="text-xs tabular-nums"
                          >
                            {l.phone}
                          </span>
                        </>
                      )}
                    </div>

                    <p className="rounded-xl border border-border/70 bg-surface-soft/50 p-3.5 text-sm leading-7 text-foreground">
                      {l.message}
                    </p>

                    {l.notes && (
                      <p className="rounded-xl border border-primary/25 bg-primary-light/30 px-3.5 py-2.5 text-sm leading-6 text-secondary">
                        <span className="font-bold">ملاحظة الفريق:</span>{" "}
                        {l.notes}
                      </p>
                    )}
                  </div>
                  <LeadActions
                    leadId={l.id}
                    options={NEXT_STATUSES[l.status] ?? []}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
