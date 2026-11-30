"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  AwardIcon,
  BarChartIcon,
  BookOpenIcon,
  CloseIcon,
  CollapseIcon,
  CreditCardIcon,
  HomeIcon,
  InboxIcon,
  MenuIcon,
  SettingsIcon,
  ShieldCheckIcon,
  UserIcon,
  UsersIcon,
} from "@/components/icons";

export type ErpNavItem = { href: string; label: string };

function NavIcon({ href }: { href: string }) {
  switch (href) {
    case "/review":
      return <BookOpenIcon className="erp-nav-icon" />;
    case "/finance":
      return <CreditCardIcon className="erp-nav-icon" />;
    case "/papers":
      return <AwardIcon className="erp-nav-icon" />;
    case "/reports":
      return <BarChartIcon className="erp-nav-icon" />;
    case "/users":
      return <UsersIcon className="erp-nav-icon" />;
    case "/audit":
      return <ShieldCheckIcon className="erp-nav-icon" />;
    case "/leads":
      return <InboxIcon className="erp-nav-icon" />;
    default:
      return <HomeIcon className="erp-nav-icon" />;
  }
}

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function subscribeCollapsedNavigation(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener("erp-navigation-change", notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener("erp-navigation-change", notify);
  };
}

function getCollapsedNavigation() {
  try {
    return window.localStorage.getItem("erp-navigation-collapsed") === "true";
  } catch {
    return false;
  }
}

function NavigationLinks({
  items,
  onNavigate,
  collapsed = false,
}: {
  items: readonly ErpNavItem[];
  onNavigate?: () => void;
  collapsed?: boolean;
}) {
  const pathname = usePathname();
  return items.map((item) => {
    const active = isActive(pathname, item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={onNavigate}
        className="erp-nav-link"
        aria-current={active ? "page" : undefined}
        title={collapsed ? item.label : undefined}
      >
        <NavIcon href={item.href} />
        <span className="erp-nav-label">{item.label}</span>
      </Link>
    );
  });
}

export function ErpDesktopNavigation({ items }: { items: readonly ErpNavItem[] }) {
  const collapsed = useSyncExternalStore(
    subscribeCollapsedNavigation,
    getCollapsedNavigation,
    () => false,
  );

  function toggle() {
    try {
      window.localStorage.setItem("erp-navigation-collapsed", String(!collapsed));
    } catch {
      return;
    }
    window.dispatchEvent(new Event("erp-navigation-change"));
  }

  return (
    <aside
      id="erp-desktop-navigation"
      className="erp-sidebar"
      data-collapsed={collapsed}
      aria-label="التنقل الإداري"
    >
      <nav className="erp-sidebar-nav" aria-label="مساحات العمل المتاحة حسب صلاحياتك">
        <NavigationLinks items={items} collapsed={collapsed} />
      </nav>
      <button
        type="button"
        onClick={toggle}
        className="erp-sidebar-toggle"
        aria-expanded={!collapsed}
        aria-controls="erp-desktop-navigation"
        aria-label={collapsed ? "توسيع القائمة الجانبية" : "طي القائمة الجانبية"}
      >
        <CollapseIcon collapsed={collapsed} className="erp-nav-icon" />
        <span className="erp-nav-label">طي القائمة</span>
      </button>
    </aside>
  );
}

export function ErpMobileNavigation({
  items,
  accountHref,
  userName,
  userEmail,
}: {
  items: readonly ErpNavItem[];
  accountHref: string;
  userName?: string | null;
  userEmail?: string | null;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  function closeMenu({ restoreFocus = true } = {}) {
    setOpen(false);
    if (restoreFocus) window.requestAnimationFrame(() => triggerRef.current?.focus());
  }

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="app-button app-button-primary h-11 w-11 p-0"
        aria-label="فتح القائمة الإدارية"
        aria-expanded={open}
        aria-controls="erp-mobile-navigation"
      >
        <MenuIcon className="h-5 w-5" />
      </button>
      {open && (
        <div className="erp-mobile-layer">
          <button
            type="button"
            className="erp-mobile-backdrop"
            aria-label="إغلاق القائمة الإدارية"
            onClick={() => closeMenu()}
          />
          <aside
            ref={panelRef}
            id="erp-mobile-navigation"
            className="erp-mobile-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="erp-mobile-title"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <strong id="erp-mobile-title" className="text-sm font-extrabold text-secondary">
                مساحات العمل
              </strong>
              <button
                ref={closeRef}
                type="button"
                onClick={() => closeMenu()}
                className="app-button app-button-outline h-11 w-11 p-0"
                aria-label="إغلاق القائمة"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            {(userName || userEmail) && (
              <div className="mt-3 flex items-center gap-2.5 rounded-[var(--radius-md)] border border-border bg-surface-soft px-3 py-2.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-surface text-primary-dark">
                  <UserIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  {userName && (
                    <p translate="no" className="truncate text-xs font-extrabold text-secondary">
                      {userName}
                    </p>
                  )}
                  {userEmail && (
                    <p translate="no" dir="ltr" className="truncate text-start text-[0.7rem] font-semibold text-muted">
                      {userEmail}
                    </p>
                  )}
                </div>
              </div>
            )}
            <nav className="mt-3 grid gap-1" aria-label="مساحات العمل المتاحة حسب صلاحياتك">
              <NavigationLinks items={items} onNavigate={() => closeMenu({ restoreFocus: false })} />
            </nav>
            <div className="mt-3 border-t border-border pt-3">
              <a
                href={accountHref}
                onClick={() => closeMenu({ restoreFocus: false })}
                className="erp-nav-link"
              >
                <SettingsIcon className="erp-nav-icon" />
                <span className="erp-nav-label">الحساب وكلمة المرور</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
