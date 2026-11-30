import type { Metadata, Viewport } from "next";
import "@alameed/ui/src/fonts/cairo.css";
import "./globals.css";
import { LearnFooter, LearnHeader } from "./shell";

export const metadata: Metadata = {
  title: {
    default: "منصة التعلم | مركز العميد للتدريب",
    template: "%s | منصة التعلم — مركز العميد",
  },
  description:
    "منصة التعلم الإلكتروني لمركز العميد للتدريب — دوراتي، دروسي، تقدمي، اختباراتي، وشهاداتي.",
};

export const viewport: Viewport = {
  themeColor: "#faf8f4",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className="h-full antialiased">
      <body className="min-h-full bg-background text-foreground">
        <a href="#main-content" className="skip-link">
          انتقل إلى المحتوى الرئيسي
        </a>
        <div className="flex min-h-screen flex-col">
          <LearnHeader />
          <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col">
            {children}
          </main>
          <LearnFooter />
        </div>
      </body>
    </html>
  );
}
