import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, BadgeCheck, Clock3, Mail, MapPin } from "lucide-react";
import { MobileNavigation } from "@/components/mobile-navigation";
import { Container } from "@/components/ui";
import { LEARN_URL } from "@/lib/portal-url";
import { NAV_ITEMS, SITE } from "@/lib/site-content";
import { auth, signOut } from "@/auth";
import { getToken } from "next-auth/jwt";
import { headers } from "next/headers";

export async function SiteHeader() {
  const session = await auth();
  let role: string | undefined;
  if (session?.user && process.env.NEXT_PUBLIC_API_URL) {
    try {
      const secureCookie = process.env.AUTH_URL?.startsWith("https://") ?? false;
      const token = await getToken({ req: { headers: await headers() }, secret: process.env.AUTH_SECRET, secureCookie });
      if (typeof token?.accessToken === "string") {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/me`, {
          headers: { Authorization: `Bearer ${token.accessToken}` },
          cache: "no-store",
          signal: AbortSignal.timeout(3000),
        });
        if (response.ok) {
          const data = await response.json() as { roles?: string[] };
          const labels: Record<string, string> = {
            system_admin: "مدير",
            finance_officer: "موظف مالي",
            content_reviewer: "مراجع",
            instructor: "مدرب",
            student: "طالب",
          };
          role = ["system_admin", "finance_officer", "content_reviewer", "instructor", "student"].find((key) => data.roles?.includes(key));
          role = role ? labels[role] : undefined;
        }
      }
    } catch {
      // The account remains usable while the profile service is unavailable.
    }
  }

  const name = session?.user?.name || session?.user?.email || "حسابي";
  const account = session?.user ? (
    <details className="header-account">
      <summary aria-label={`حساب ${name}`}>
        <span className="account-avatar" aria-hidden="true">{Array.from(name.trim())[0] || "ح"}</span>
        <span className="account-name">
          {name}
          <small>{role || "حسابي"}</small>
        </span>
      </summary>
      <div className="account-menu">
        <a href={LEARN_URL}>منصة التعلم</a>
        <form action={async () => { "use server"; await signOut({ redirectTo: "/" }); }}>
          <button type="submit">تسجيل الخروج</button>
        </form>
      </div>
    </details>
  ) : (
    <Link href="/login" className="button button-ghost">تسجيل الدخول</Link>
  );

  return (
    <header className="site-header">
      <Container className="header-inner">
        <Link href="/" className="brand-lockup" aria-label={`${SITE.nameAr} — الرئيسية`}>
          <span className="brand-mark">
            <Image src="/brand/logo.webp" alt="" width={44} height={44} priority className="h-full w-full object-contain" />
          </span>
          <span className="min-w-0">
            <span className="brand-title">{SITE.nameAr}</span>
            <span className="brand-subtitle" translate="no">{SITE.nameEn}</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="القائمة الرئيسية">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className={item.href === "/courses" || item.href === "/about" ? "" : "expanded-nav-item"}>
                <Link href={item.href} className="nav-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <MobileNavigation signedIn={!!session?.user} learnUrl={LEARN_URL} />

        <div className="header-actions">
          <Link href="/verify" className="nav-link verify-link">
            <BadgeCheck className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            تحقق من شهادة
          </Link>
          {account}
          <a href={LEARN_URL} className="button button-secondary">
            منصة التعلم
            <ArrowUpLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </Container>
      {session?.user && <div className="compact-account">{account}</div>}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-main">
          <div className="max-w-md">
            <Link href="/" className="brand-lockup brand-lockup-light">
              <span className="brand-mark brand-mark-light">
                <Image src="/brand/logo.webp" alt="" width={44} height={44} className="h-full w-full object-contain" />
              </span>
              <span className="min-w-0">
                <span className="brand-title text-white">{SITE.nameAr}</span>
                <span className="brand-subtitle" translate="no">{SITE.nameEn}</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/70">{SITE.description}</p>
          </div>

          <div>
            <h2 className="footer-title">روابط سريعة</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-0.5 text-sm text-white/75">
              <li><Link href="/courses">الدورات</Link></li>
              <li><Link href="/about">عن المركز</Link></li>
              <li><Link href="/verify">تحقق من شهادة</Link></li>
              <li><Link href="/contact">تواصل معنا</Link></li>
              <li><Link href="/privacy">سياسة الخصوصية</Link></li>
              <li><Link href="/terms">الشروط والأحكام</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-title">تواصل معنا</h2>
            <ul className="mt-3 space-y-1 text-sm text-white/75">
              <li className="flex min-h-11 items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{SITE.location}</span>
              </li>
              <li className="flex min-h-11 items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a dir="ltr" translate="no" href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li className="flex min-h-11 items-center gap-3">
                <Clock3 className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{SITE.workHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © <span className="tabular-nums">{new Date().getFullYear()}</span> {SITE.nameAr}. جميع الحقوق محفوظة.
          </p>
          <a href={LEARN_URL} className="inline-flex items-center gap-2 font-bold text-white/85">
            منصة التعلم
            <ArrowUpLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
