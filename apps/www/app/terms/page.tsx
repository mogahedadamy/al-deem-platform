import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "الشروط والأحكام",
  description: "الشروط العامة لاستخدام خدمات مركز العميد ومنصته التدريبية.",
};

const TERMS_SECTIONS = [
  {
    title: "الحساب والتسجيل",
    body: "يلتزم المستخدم بتقديم بيانات صحيحة والمحافظة على سرية حسابه. تفعيل الدورة المدفوعة يتم بعد مراجعة طلب الدفع واعتماده.",
  },
  {
    title: "المحتوى التعليمي",
    body: "المحتوى مخصص للاستخدام الشخصي للمتدرب، ولا يجوز نسخه أو إعادة نشره أو مشاركة بيانات الوصول دون إذن مكتوب.",
  },
  {
    title: "الاختبارات والشهادات",
    body: "تُصدر الشهادة عند استيفاء متطلبات إكمال البرنامج والنجاح المحددة. يمكن للجهات التحقق من الشهادة باستخدام الرقم التسلسلي.",
  },
  {
    title: "التعديلات والاسترداد",
    body: "تحدد سياسة التأجيل أو الاسترداد وفق نوع البرنامج وحالته ووقت تقديم الطلب. يجب تأكيد السياسة المالية التفصيلية مع إدارة المركز قبل السداد.",
  },
] as const;

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="الشروط"
        title="استخدام واضح وعادل للخدمة"
        description="تنظم هذه الشروط استخدام الموقع ومنصة التعلم والتسجيل في البرامج التدريبية."
      />

      <section className="section-shell pt-10">
        <Container className="max-w-3xl">
          <article className="card p-6 md:p-10">
            <div className="divide-y divide-border">
              {TERMS_SECTIONS.map((section, index) => (
                <section
                  key={section.title}
                  className="py-6 first:pt-0 last:pb-0"
                >
                  <span className="text-xs font-extrabold text-primary tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-1.5 text-xl font-black text-secondary">
                    {section.title}
                  </h2>
                  <p className="mt-2.5 max-w-[68ch] text-base leading-8 text-muted-foreground">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>

            <p className="mt-8 border-t border-border pt-6 text-sm leading-7 text-muted-foreground">
              آخر تحديث: سبتمبر{" "}
              <span className="tabular-nums">2026</span>. تحتاج البنود المالية
              والقانونية النهائية إلى اعتماد إدارة المركز قبل الإطلاق التجاري
              العام.
            </p>
          </article>
        </Container>
      </section>
    </>
  );
}
