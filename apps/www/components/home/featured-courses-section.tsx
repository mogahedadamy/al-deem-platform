import { ArrowLeft } from "lucide-react";
import { CourseCard } from "@/components/catalog";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import type { Course } from "@/lib/api";

export function FeaturedCoursesSection({ courses }: { courses: Course[] }) {
  return (
    <section className="section-shell scroll-mt-24" id="courses">
      <Container>
        <div className="featured-heading">
          <SectionHeading
            align="start"
            eyebrow="دورات مختارة"
            title="اختر دورتك القادمة"
            description="برامج متنوعة بمستويات واضحة وأسعار معلنة، مع إمكانية التعلم والمتابعة من حساب واحد."
          />
          <ButtonLink href="/courses" variant="ghost" className="shrink-0">
            عرض كل الدورات
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        {courses.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course, index) => (
              <CourseCard key={course.id} course={course} priority={index < 3} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm leading-7 text-muted-foreground max-lg:p-6">
            يجري تحديث قائمة الدورات. يمكنك فتح الكتالوج للاطلاع على البرامج
            المتاحة.
          </div>
        )}
      </Container>
    </section>
  );
}
