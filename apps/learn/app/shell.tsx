import Image from "next/image";
import Link from "next/link";
import { auth, signOut } from "@/auth";
import {
  ChevronDownIcon,
  ExternalLinkIcon,
  UserIcon,
} from "@/components/icons";
import { SITE_URL, siteUrl } from "@/lib/site-url";
import { LearnMobileNavigation } from "./mobile-navigation";

const NAV = [
  { href: "/dashboard", label: "لوحة التحكم" },
  { href: "/certificates", label: "شهاداتي" },
  { href: siteUrl("/courses"), label: "الدورات" },
];

const IDENTITY_ACCOUNT_URL = `${process.env.AUTH_ZITADEL_ISSUER ?? "http://localhost:8091"}/ui/console/users/me`;

export async function LearnHeader() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="app-container flex h-16 items-center justify-between gap-4 md:h-20">
        <Link
          href={session ? "/dashboard" : "/"}
          className="flex min-h-11 min-w-0 items-center gap-3"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[var(--radius-md)] border border-border bg-surface p-1 shadow-[var(--shadow-xs)]">
            <Image
              src="/brand/logo.webp"
              width={36}
              height={36}
              alt=""
              priority
            />
          </span>
          <span className="min-w-0">
            <strong className="block truncate text-sm font-extrabold text-secondary sm:text-base">
              منصة العميد للتعلم
            </strong>
            <small
              translate="no"
              className="hidden text-[0.7rem] font-semibold tracking-wide text-muted sm:block"
            >
              Alameed Learning
            </small>
          </span>
        </Link>

        {session ? (
          <>
            <nav
              className="hidden items-center gap-1.5 text-sm font-bold text-muted md:flex lg:gap-2"
              aria-label="تنقل منصة التعلم"
            >
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-11 items-center whitespace-nowrap rounded-[var(--radius-sm)] px-3 transition-colors duration-150 hover:bg-surface-soft hover:text-secondary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <details className="account-menu relative hidden md:block">
                <summary
                  className="flex min-h-11 max-w-44 cursor-pointer list-none items-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm font-bold text-secondary shadow-[var(--shadow-xs)] transition-colors duration-150 hover:border-border-strong hover:bg-surface-soft"
                  aria-label="فتح قائمة الحساب"
                >
                  <UserIcon className="h-4 w-4 shrink-0 text-primary-dark" />
                  <span className="truncate">
                    {session.user?.name ?? "حسابي"}
                  </span>
                  <ChevronDownIcon className="h-4 w-4 shrink-0 text-muted" />
                </summary>
                <div className="absolute end-0 top-[calc(100%+0.5rem)] z-50 w-64 rounded-[var(--radius-lg)] border border-border bg-surface p-2 shadow-[var(--shadow-md)]">
                  {session.user?.email && (
                    <p
                      translate="no"
                      dir="ltr"
                      className="truncate border-b border-border px-3 py-2 text-start text-xs font-semibold text-muted"
                    >
                      {session.user.email}
                    </p>
                  )}
                  <div className="mt-1 grid gap-0.5">
                    <Link
                      href="/profile"
                      className="flex min-h-11 items-center rounded-[var(--radius-sm)] px-3 text-sm font-bold text-secondary transition-colors duration-150 hover:bg-surface-soft hover:text-primary-dark"
                    >
                      ملفي الشخصي
                    </Link>
                    <a
                      href={IDENTITY_ACCOUNT_URL}
                      className="flex min-h-11 items-center justify-between gap-2 rounded-[var(--radius-sm)] px-3 text-sm font-bold text-secondary transition-colors duration-150 hover:bg-surface-soft hover:text-primary-dark"
                    >
                      <span>الحساب وكلمة المرور</span>
                      <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0 text-muted" />
                    </a>
                    <form
                      action={async () => {
                        "use server";
                        await signOut({ redirectTo: "/" });
                      }}
                    >
                      <button
                        type="submit"
                        className="flex min-h-11 w-full cursor-pointer items-center rounded-[var(--radius-sm)] px-3 text-start text-sm font-bold text-danger transition-colors duration-150 hover:bg-danger-soft"
                      >
                        تسجيل الخروج
                      </button>
                    </form>
                  </div>
                </div>
              </details>

              <LearnMobileNavigation
                items={[
                  ...NAV,
                  { href: "/profile", label: "ملفي الشخصي" },
                  { href: IDENTITY_ACCOUNT_URL, label: "الحساب وكلمة المرور" },
                ]}
                userName={session.user?.name}
                userEmail={session.user?.email}
              >
                <form
                  action={async () => {
                    "use server";
                    await signOut({ redirectTo: "/" });
                  }}
                >
                  <button
                    type="submit"
                    className="flex min-h-11 w-full cursor-pointer items-center rounded-[var(--radius-sm)] px-3 text-start text-sm font-bold text-danger transition-colors duration-150 hover:bg-danger-soft"
                  >
                    تسجيل الخروج
                  </button>
                </form>
              </LearnMobileNavigation>
            </div>
          </>
        ) : (
          <Link
            href="/login"
            className="app-button app-button-primary min-h-11 px-5"
          >
            تسجيل الدخول
          </Link>
        )}
      </div>
    </header>
  );
}

export function LearnFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="app-container flex flex-col gap-2 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:py-6">
        <span>
          © <span className="tabular-nums">{year}</span> مركز العميد للتدريب — منصة التعلم
        </span>
        <Link
          href={SITE_URL}
          className="inline-flex min-h-11 items-center gap-1.5 font-bold text-secondary transition-colors duration-150 hover:text-primary-dark"
        >
          <span>الموقع الرسمي</span>
          <ExternalLinkIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
    </footer>
  );
}
