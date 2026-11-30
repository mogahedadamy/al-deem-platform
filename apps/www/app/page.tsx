import { AboutStorySection } from "@/components/home/about-story-section";
import { CredentialsSection } from "@/components/home/credentials-section";
import { ExpertsSection } from "@/components/home/experts-section";
import { FaqAndCtaSection } from "@/components/home/faq-and-cta-section";
import { FeaturedCoursesSection } from "@/components/home/featured-courses-section";
import { HeroSection } from "@/components/home/hero-section";
import { JourneySection } from "@/components/home/journey-section";
import { StatsStrip } from "@/components/home/stats-strip";
import { TrainingProgramsSection } from "@/components/home/training-programs-section";
import { ValuePillarsSection } from "@/components/home/value-pillars-section";
import { listCourses } from "@/lib/api";
import { SITE } from "@/lib/site-content";

export const revalidate = 60;

export default async function HomePage() {
  let featuredCourses: Awaited<ReturnType<typeof listCourses>>["items"] = [];
  try {
    featuredCourses = (await listCourses({ page: 1, pageSize: 6 })).items.slice(
      0,
      6,
    );
  } catch {
    // الصفحة التسويقية تبقى متاحة حتى عند تعطل خدمة الكتالوج.
  }

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE.nameAr,
    alternateName: SITE.nameEn,
    url: "https://alameedtraining.com",
    logo: "https://alameedtraining.com/brand/logo.webp",
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "الخرطوم",
      addressCountry: "SD",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <HeroSection />
      <StatsStrip />
      <FeaturedCoursesSection courses={featuredCourses} />
      <ValuePillarsSection />
      <AboutStorySection />
      <TrainingProgramsSection />
      <JourneySection />
      <ExpertsSection />
      <CredentialsSection />
      <FaqAndCtaSection />
    </>
  );
}
