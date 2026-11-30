import type { Metadata, Viewport } from "next";
import { SiteFooter, SiteHeader } from "@/components/chrome";
import { SITE } from "@/lib/site-content";
import "@alameed/ui/src/fonts/cairo.css";
import "./globals.css";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://alameedtraining.com";

export const viewport: Viewport = {
  themeColor: "#faf8f4",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: `${SITE.nameAr} | تعلّم بمهارة وتقدّم بثقة`,
    template: `%s | ${SITE.nameShort}`,
  },
  description: SITE.description,
  applicationName: SITE.nameAr,
  openGraph: {
    type: "website",
    locale: "ar_SD",
    siteName: SITE.nameAr,
    title: `${SITE.nameAr} | تدريب مهني موثوق`,
    description: SITE.description,
    images: [{ url: "/brand/hero-bg.jpg", width: 1600, height: 900, alt: SITE.nameAr }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.nameAr,
    description: SITE.description,
    images: ["/brand/hero-bg.jpg"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className="h-full antialiased">
      <body className="min-h-full bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-lg focus:border focus:border-border focus:bg-surface focus:px-4 focus:py-2.5 focus:font-bold focus:text-secondary focus:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          الانتقال إلى المحتوى
        </a>
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main id="main-content" className="flex flex-1 flex-col">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
