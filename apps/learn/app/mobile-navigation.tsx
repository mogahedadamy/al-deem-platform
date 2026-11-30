"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { CloseIcon, ExternalLinkIcon, MenuIcon } from "@/components/icons";

export type MobileNavItem = { href: string; label: string };

type LearnMobileNavigationProps = {
  items: readonly MobileNavItem[];
  userName?: string | null;
  userEmail?: string | null;
  children?: ReactNode;
};

export function LearnMobileNavigation({
  items,
  userName,
  userEmail,
  children,
}: LearnMobileNavigationProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="app-button app-button-primary h-11 w-11 p-0"
        aria-label="فتح القائمة"
        aria-expanded={open}
        aria-controls="learn-mobile-menu"
      >
        <MenuIcon className="h-5 w-5" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[70] bg-surface-ink/45 backdrop-blur-xs"
          role="presentation"
          onClick={closeMenu}
        >
          <nav
            id="learn-mobile-menu"
            className="absolute inset-x-3 top-3 max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain rounded-[var(--radius-lg)] border border-border bg-surface p-3 shadow-[var(--shadow-md)]"
            aria-label="قائمة منصة التعلم"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="min-w-0">
                <strong className="block truncate text-sm font-extrabold text-secondary">
                  {userName ?? "منصة التعلم"}
                </strong>
                {userEmail && (
                  <p
                    translate="no"
                    dir="ltr"
                    className="truncate text-start text-xs text-muted"
                  >
                    {userEmail}
                  </p>
                )}
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={closeMenu}
                className="app-button app-button-outline h-11 w-11 shrink-0 p-0"
                aria-label="إغلاق القائمة"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-2 grid gap-1">
              {items.map((item) =>
                item.href.startsWith("http") ? (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center justify-between gap-2 rounded-[var(--radius-sm)] px-3 text-sm font-bold text-secondary transition-colors duration-150 hover:bg-surface-soft hover:text-primary-dark"
                  >
                    <span>{item.label}</span>
                    <ExternalLinkIcon className="h-4 w-4 shrink-0 text-muted" />
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center rounded-[var(--radius-sm)] px-3 text-sm font-bold text-secondary transition-colors duration-150 hover:bg-surface-soft hover:text-primary-dark"
                  >
                    {item.label}
                  </Link>
                ),
              )}
              {children && (
                <div className="mt-1 border-t border-border pt-2">{children}</div>
              )}
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
