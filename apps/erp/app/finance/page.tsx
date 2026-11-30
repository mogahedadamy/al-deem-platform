// قائمة انتظار مراجعة الدفعات — للموظف المالي المخصص (قرار #6).
import { auth } from "@/auth";
import Link from "next/link";
import {
  CheckCircleIcon,
  ClockIcon,
  CreditCardIcon,
  ExternalLinkIcon,
  ShieldCheckIcon,
} from "@/components/icons";
import { ReviewActions } from "./client";

export const metadata = { title: "مراجعة الدفعات" };

type Payment = {
  id: string;
  enrollmentId: string;
  studentId: string;
  method: string;
  amount: number;
  currency: string;
  status: string;
  receiptUrl: string;
  bankReference: string | null;
  rejectionReason: string | null;
  createdAt: string;
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001/v1";

function receiptHref(reference: string) {
  return reference.startsWith("receipt://")
    ? `/api/finance/receipts/${encodeURIComponent(reference.slice("receipt://".length))}`
    : reference;
}

async function fetchPayments(token: string) {
  const res = await fetch(`${API_BASE}/finance/payments?pageSize=50`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json() as Promise<{ items: Payment[]; total: number }>;
}

export default async function FinancePage() {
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

  const data = await fetchPayments(token);
  if (data === null) {
    return (
      <div className="app-page flex flex-1 items-center justify-center">
        <div className="app-card w-full max-w-md p-6 text-center">
          <ShieldCheckIcon className="mx-auto mb-3 h-8 w-8 text-primary-dark" />
          <h1 className="text-lg font-black text-secondary">مراجعة الدفعات</h1>
          <p className="mt-2 text-sm leading-7 text-muted">
            لا تملك صلاحية مراجعة الدفعات — لحساب الموظف المالي فقط.
          </p>
        </div>
      </div>
    );
  }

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
            <span className="font-semibold text-secondary">مراجعة الدفعات</span>
          </nav>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="app-kicker">المالية</p>
              <h1 className="app-title">طلبات الدفع بانتظار المراجعة</h1>
              <p className="app-description">
                تحويل بنكي — اعتمد الإيصال فيُفعَّل التسجيل فورًا وذريًا. قراراتك تُسجَّل في سجل التدقيق.
              </p>
            </div>
            <span className="app-badge shrink-0 self-start border border-primary/30 bg-primary-light text-secondary tabular-nums sm:self-end">
              <ClockIcon className="h-3.5 w-3.5 text-primary-dark" />
              {data.total} بانتظار المراجعة
            </span>
          </div>
        </div>
      </header>

      <div className="app-page flex-1">
        {data.items.length === 0 ? (
          <div className="app-empty">
            <CheckCircleIcon className="mx-auto mb-3 h-8 w-8 text-success" />
            <p className="font-bold text-secondary">لا طلبات بانتظار المراجعة</p>
            <p className="mt-1 text-sm text-muted">
              ستظهر الطلبات هنا فور رفع الطلاب لإيصالاتهم.
            </p>
          </div>
        ) : (
          <ul className="space-y-4">
            {data.items.map((p) => (
              <li
                key={p.id}
                className="app-card flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-start lg:justify-between"
              >
                <div className="min-w-0 flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 text-xl font-black text-secondary tabular-nums sm:text-2xl">
                      <CreditCardIcon className="h-5 w-5 shrink-0 text-primary-dark" />
                      {p.amount.toLocaleString("ar-EG")}{" "}
                      {p.currency === "SDG" ? "ج.س" : p.currency}
                    </span>
                    {p.bankReference && (
                      <code
                        dir="ltr"
                        translate="no"
                        className="inline-flex items-center rounded-lg border border-border bg-surface-soft px-2.5 py-1 font-mono text-xs font-semibold text-secondary tabular-nums"
                      >
                        {p.bankReference}
                      </code>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <ClockIcon className="h-3.5 w-3.5 shrink-0 text-muted" />
                      <time dateTime={p.createdAt} className="tabular-nums">
                        {new Date(p.createdAt).toLocaleString("ar-EG", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </time>
                    </span>
                  </div>
                  <div>
                    <a
                      href={receiptHref(p.receiptUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="app-button app-button-outline min-h-11 text-sm"
                    >
                      <span>فتح الإيصال</span>
                      <ExternalLinkIcon className="h-4 w-4 text-primary-dark" />
                    </a>
                  </div>
                </div>
                <ReviewActions paymentId={p.id} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
