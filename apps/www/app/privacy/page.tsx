import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  description: "سياسة خصوصية بيانات مستخدمي منصة مركز العميد.",
};

const PRIVACY_SECTIONS = [
  {
    title: "البيانات التي نجمعها",
    body: "نجمع البيانات الضرورية لتقديم الخدمة، مثل الاسم ووسائل التواصل وبيانات التسجيل والتقدم وطلبات الدفع. لا نطلب معلومات لا ترتبط مباشرة بالخدمة.",
  },
  {
    title: "كيف نستخدم البيانات",
    body: "تستخدم البيانات لإدارة حسابك، وتقديم البرامج، ومراجعة التسجيلات، وإصدار الشهادات، والرد على الاستفسارات، وتحسين جودة الخدمة.",
  },
  {
    title: "الحماية والمشاركة",
    body: "نطبق ضوابط وصول وصلاحيات لحماية البيانات، ولا نشاركها مع طرف ثالث إلا بقدر ما يلزم لتشغيل الخدمة أو امتثالاً لالتزام قانوني.",
  },
  {
    title: "حقوقك",
    body: "يمكنك طلب تصحيح بياناتك أو الاستفسار عن استخدامها عبر صفحة التواصل. قد نحتفظ بالسجلات الأكاديمية والمالية للمدة اللازمة للالتزامات التشغيلية والقانونية.",
  },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="الخصوصية"
        title="بياناتك مسؤولية نحميها"
        description="توضح هذه الصفحة المبادئ العامة التي نتبعها عند جمع بياناتك واستخدامها أثناء التواصل والتسجيل والتعلم."
      />

      <section className="section-shell pt-10">
        <Container className="max-w-3xl">
          <article className="card p-6 md:p-10">
            <div className="divide-y divide-border">
              {PRIVACY_SECTIONS.map((section, index) => (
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
              <span className="tabular-nums">2026</span>. تُراجع الصياغة
              القانونية النهائية قبل الإطلاق التجاري العام.
            </p>
          </article>
        </Container>
      </section>
    </>
  );
}
