import Link from "next/link";
import type { ComponentType, ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`site-container ${className}`.trim()}>{children}</div>;
}

export function Eyebrow({
  children,
  icon: Icon,
}: {
  children: ReactNode;
  icon?: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}) {
  return (
    <div className="eyebrow">
      {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden={true} />}
      <span>{children}</span>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "start";
}) {
  return (
    <div className={`section-heading ${align === "start" ? "section-heading-start" : ""}`.trim()}>
      {eyebrow && <span className="section-kicker">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "light" | "gold";
  className?: string;
  external?: boolean;
}) {
  const classes = `button button-${variant} ${className}`.trim();
  if (external) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="page-hero">
      <Container>
        <nav aria-label="مسار التنقل" className="mb-3 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link
            className="inline-flex min-h-11 items-center font-semibold text-muted-foreground underline-offset-4 transition-colors duration-200 hover:text-secondary hover:underline"
            href="/"
          >
            الرئيسية
          </Link>
          <span aria-hidden="true" className="text-border-strong">/</span>
          <span aria-current="page" className="font-bold text-primary-dark">{eyebrow}</span>
        </nav>
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
      </Container>
    </header>
  );
}
