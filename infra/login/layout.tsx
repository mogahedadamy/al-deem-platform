import "@/styles/globals.scss";
import "@/styles/alameed/fonts/cairo.css";
import "@/styles/alameed/account-entry.css";
import "@/styles/alameed/identity.css";
import { LanguageProvider } from "@/components/language-provider";
import { LanguageSwitcher } from "@/components/language-switcher";
import { LANGS } from "@/lib/i18n";
import { getAllowedLanguages } from "@/lib/server/zitadel";
import { getServiceConfig } from "@/lib/server/service-url";
import { headers } from "next/headers";
import * as Tooltip from "@radix-ui/react-tooltip";
import { getLocale } from "next-intl/server";
import type { ReactNode } from "react";

export const metadata = { title: "الحساب الموحد | مركز العميد للتدريب", robots: { index: false, follow: false } };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  const settings = await getAllowedLanguages(getServiceConfig(await headers()));
  const languages = LANGS.filter(({ code }) => !settings.allowedLanguages?.length || settings.allowedLanguages.includes(code));
  return (
    <html lang={locale} dir={["ar", "fa", "he", "ur"].includes(locale) ? "rtl" : "ltr"}>
      <body>
        <LanguageProvider>
          <Tooltip.Provider>
            <main className="identity-page">
              <section className="identity-shell" aria-label="الحساب الموحد">
                <div className="identity-brand" lang="ar" dir="rtl">
                  <img src={process.env.NEXT_PUBLIC_BASE_PATH + "/alameed-logo.webp"} width="72" height="72" alt="" />
                  <div><strong>مركز العميد للتدريب</strong><span>الحساب الموحد</span></div>
                </div>
                <div className="identity-panel">
                  {children}
                  <div className="identity-language">
                    <LanguageSwitcher languages={languages} />
                  </div>
                </div>
              </section>
            </main>
          </Tooltip.Provider>
        </LanguageProvider>
      </body>
    </html>
  );
}
