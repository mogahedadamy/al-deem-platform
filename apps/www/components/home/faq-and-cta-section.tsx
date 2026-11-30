import { ArrowLeft, ChevronLeft, Headphones, MessageCircle } from "lucide-react";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { FAQS } from "@/lib/site-content";

export function FaqAndCtaSection() {
  return (
    <>
      <section className="section-shell section-soft">
        <Container className="grid gap-10 max-lg:gap-7 lg:grid-cols-[.75fr_1.25fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <Eyebrow icon={Headphones}>إجابات سريعة</Eyebrow>
            <h2 className="mt-5 text-3xl font-black leading-tight text-secondary [text-wrap:balance] lg:text-4xl">
              كل ما تحتاج معرفته قبل أن تبدأ
            </h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              إذا لم تجد إجابتك، فريقنا جاهز لمساعدتك واختيار المسار الأنسب لك.
            </p>
            <ButtonLink href="/contact" variant="ghost" className="mt-6">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              تواصل مع الفريق
            </ButtonLink>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {FAQS.map((item, index) => (
              <details
                key={item.question}
                className="group py-1"
                open={index === 0}
              >
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-base font-black text-secondary transition-colors hover:text-primary-dark [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <ChevronLeft
                    className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-open:-rotate-90"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-4 pe-6 text-sm leading-8 text-muted-foreground">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-dark border-t border-white/10 py-14 lg:py-20">
        <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="section-kicker">ابدأ الآن</span>
            <h2 className="text-3xl font-black leading-tight text-white [text-wrap:balance] lg:text-4xl">
              خطوتك التالية أقرب مما تتوقع
            </h2>
            <p className="mt-3 text-base leading-8 text-white/75">
              اختر دورتك، أو تحدث مع فريقنا لنساعدك في بناء مسار يناسب هدفك
              المهني.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href="/courses" variant="gold">
              تصفح الدورات
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href="/contact"
              variant="ghost"
              className="!border-white/30 !bg-white/[0.06] !text-white hover:!border-white/55 hover:!bg-white/[0.14]"
            >
              تحدث معنا
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
