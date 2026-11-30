import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { ButtonLink, Container } from "@/components/ui";
import { TRUST_ITEMS } from "@/lib/site-content";

export function HeroSection() {
  return (
    <section
      className="section-dark border-b border-white/10"
      aria-labelledby="home-heading"
    >
      <Container className="py-10 sm:py-14 lg:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-3 text-xs font-extrabold tracking-wide text-accent sm:text-sm">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              <span>مركز سوداني للتدريب المهني المتقدم</span>
            </p>

            <h1
              id="home-heading"
              className="mt-5 text-[clamp(2rem,4vw,3.75rem)] font-black leading-[1.3] tracking-[-0.03em] text-white [text-wrap:balance]"
            >
              المعرفة التي تبدأ بها،
              <span className="mt-1 block text-accent">والأثر الذي تصنعه.</span>
            </h1>

            <p className="mt-5 max-w-[38rem] text-base leading-8 text-white/80 sm:text-lg">
              برامج تدريبية عملية يقودها خبراء، ومنصة تعلم ترافقك من اختيار الدورة
              حتى الحصول على شهادة قابلة للتحقق.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href="/courses" variant="gold">
                استكشف الدورات
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href="/about"
                variant="ghost"
                className="!border-white/30 !bg-white/[0.06] !text-white hover:!border-white/55 hover:!bg-white/[0.14]"
              >
                تعرّف على المركز
              </ButtonLink>
            </div>

            <ul
              aria-label="مزايا الاعتماد والثقة"
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/12 pt-5"
            >
              {TRUST_ITEMS.map((item) => (
                <li
                  key={item.label}
                  className="inline-flex items-center gap-2 text-xs font-bold text-white/75 sm:text-sm"
                >
                  <item.icon
                    className="h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/12 bg-secondary lg:aspect-[4/3]">
            <Image
              src="/brand/hero-bg.jpg"
              alt="قاعة تدريب وجلسة عمل مهنية في مركز العميد للتدريب"
              fill
              priority
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
