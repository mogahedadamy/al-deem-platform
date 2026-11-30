import type { Metadata } from "next";
import { Building2, Check, Clock3, Mail, MapPin, MessageCircle } from "lucide-react";
import { ButtonLink, Container, PageHero } from "@/components/ui";
import { SITE } from "@/lib/site-content";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description:
    "اسأل عن الدورات أو اطلب برنامجاً تدريبياً لمؤسستك — فريق مركز العميد في خدمتك.",
};

const CONTACT_ITEMS = [
  {
    icon: Mail,
    title: "البريد الإلكتروني",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    noTranslate: true,
  },
  {
    icon: MessageCircle,
    title: "الاستفسارات",
    value: "عبر النموذج المباشر",
    href: "#contact-form",
    noTranslate: false,
  },
  {
    icon: MapPin,
    title: "الموقع",
    value: SITE.location,
    noTranslate: false,
  },
  {
    icon: Clock3,
    title: "ساعات العمل",
    value: SITE.workHours,
    noTranslate: false,
  },
] as const;

const INSTITUTIONAL_FEATURES = [
  "تحليل الاحتياج التدريبي",
  "محتوى وجدول مرنان",
  "تقارير حضور وتقييم",
  "شهادات قابلة للتحقق",
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="نحن قريبون منك"
        title="تواصل مع فريق يفهم احتياجك"
        description="سواء كنت تبحث عن دورة مناسبة أو برنامج مخصص لمؤسستك، سنساعدك في الوصول إلى الخيار الصحيح."
      >
        <ButtonLink href="#contact-form" className="mt-7">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          أرسل استفسارك
        </ButtonLink>
      </PageHero>

      <section className="section-shell">
        <Container className="max-lg:flex max-lg:flex-col">
          <h2 className="sr-only">قنوات التواصل</h2>
          <div className="grid divide-y divide-border overflow-hidden rounded-[var(--radius-lg,1.25rem)] border border-border bg-surface max-lg:order-2 max-lg:mt-8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
            {CONTACT_ITEMS.map((item, index) => (
              <article
                key={item.title}
                className={[
                  "flex items-start gap-3.5 p-5",
                  index < 2 ? "sm:border-b sm:border-border lg:border-b-0" : "",
                  index % 2 === 0 ? "sm:border-e sm:border-border" : "",
                  index < CONTACT_ITEMS.length - 1
                    ? "lg:border-e lg:border-border"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <item.icon
                  className="mt-1 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <h3 className="text-sm font-black text-secondary">
                    {item.title}
                  </h3>
                  {"href" in item && item.href ? (
                    <a
                      href={item.href}
                      dir="auto"
                      translate={item.noTranslate ? "no" : undefined}
                      className="mt-1 inline-flex min-h-11 items-center break-all text-sm font-bold leading-7 text-muted-foreground transition-colors hover:text-primary-dark"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-1.5 text-sm font-bold leading-7 text-muted-foreground">
                      {item.value}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-8 max-lg:order-1 max-lg:mt-0 max-lg:gap-6 lg:grid-cols-[.78fr_1.22fr] lg:items-start">
            <aside className="section-dark rounded-2xl border border-white/10 p-6 max-lg:order-last lg:p-8">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06] text-accent">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-2xl font-black text-white">
                تدريب مؤسسي مصمم لكم
              </h2>
              <p className="mt-4 text-sm leading-8 text-white/70">
                نصمم برامج للفرق والمؤسسات وفق فجوة المهارات والوقت المتاح، مع
                متابعة للحضور وتقييم واضح للنتائج.
              </p>
              <ul className="mt-6 space-y-3 border-t border-white/12 pt-5 text-sm font-bold text-white/85">
                {INSTITUTIONAL_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <Check
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </aside>

            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
