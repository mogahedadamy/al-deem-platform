import Link from "next/link";
import { auth } from "@/auth";
import { API_BASE } from "@/lib/api";
import {
  AlertTriangleIcon,
  ExternalLinkIcon,
  ShieldIcon,
} from "@/components/icons";
import { ProfileForm } from "./profile-form";

export const metadata = { title: "ملفي الشخصي" };

type Profile = {
  fullName: string;
  email: string;
  phone?: string | null;
  bio?: string | null;
};

export default async function ProfilePage() {
  const session = await auth();
  const accessToken = (session as { accessToken?: string } | null)?.accessToken;
  let profile: Profile | null = null;
  if (accessToken) {
    const response = await fetch(`${API_BASE}/me`, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    }).catch(() => null);
    if (response?.ok) profile = (await response.json()) as Profile;
  }

  if (!profile) {
    return (
      <div className="app-page max-w-3xl">
        <div
          className="app-alert border-amber-200 bg-amber-50 text-amber-900"
          role="alert"
        >
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-800">
            <AlertTriangleIcon className="h-5 w-5" />
          </div>
          <h1 className="text-xl font-black text-amber-900">
            تعذر تحميل ملفك الشخصي
          </h1>
          <p className="mt-2 text-sm leading-7">
            تأكد من اتصالك ثم أعد المحاولة. لم تتأثر بيانات حسابك.
          </p>
          <Link
            href="/dashboard"
            className="app-button app-button-primary mt-5 min-h-11"
          >
            العودة إلى لوحة التحكم
          </Link>
        </div>
      </div>
    );
  }

  const accountUrl = `${process.env.AUTH_ZITADEL_ISSUER ?? "http://localhost:8091"}/ui/console/users/me`;

  return (
    <div className="flex flex-1 flex-col">
      <header className="app-header-band">
        <div className="app-container py-8 sm:py-10">
          <nav className="mb-3 text-sm text-muted" aria-label="مسار التنقل">
            <Link
              href="/dashboard"
              className="transition-colors hover:text-primary-dark"
            >
              لوحة التحكم
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="font-semibold text-secondary">ملفي الشخصي</span>
          </nav>
          <p className="app-kicker">الحساب</p>
          <h1 className="app-title">بياناتك وحماية حسابك</h1>
          <p className="app-description">
            حدّث بياناتك الأساسية هنا، واستخدم بوابة الحساب الآمنة لتغيير البريد أو
            كلمة المرور وإدارة الأجهزة والجلسات.
          </p>
        </div>
      </header>

      <div className="app-page flex-1">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start">
          <ProfileForm profile={profile} />

          <aside className="app-card p-5 sm:p-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-soft text-secondary">
                <ShieldIcon className="h-4 w-4" />
              </span>
              <h2 className="text-base font-black text-secondary">حماية الحساب</h2>
            </div>
            <p className="mt-3 text-sm leading-7 text-muted">
              كلمة المرور، البريد الإلكتروني، التحقق الثنائي والجلسات النشطة تُدار
              مركزيًا من بوابة الحساب الموحدة.
            </p>
            <a
              href={accountUrl}
              className="app-button app-button-outline mt-5 min-h-11 w-full text-sm"
            >
              إدارة الحساب وكلمة المرور
              <ExternalLinkIcon className="h-4 w-4" />
            </a>
          </aside>
        </div>
      </div>
    </div>
  );
}
