

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { BannerSection } from "@/components/landing/BannerSection";
import { AboutSection } from "@/components/landing/AboutSection";
import { CoursesSection } from "@/components/landing/CoursesSection";
import { TimetableSection } from "@/components/landing/TimetableSection";
import { ModernFeaturesSection } from "@/components/landing/ModernFeaturesSection";
// import { FreeLessonsSection } from "@/components/landing/FreeLessonsSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { FooterSection } from "@/components/landing/FooterSection";
import { ExamResultsTeaser } from "@/components/landing/exam-results/ExamResultsTeaser";
import { db } from "@/lib/db";
import { academicYearsTable, institutesTable, timetablesTable } from "@/lib/db/schemas";
import { eq, asc } from "drizzle-orm";
import { getLandingPageContent } from "@/lib/actions/content";

export const dynamic = 'force-dynamic';

export default async function Home() {
  const years = await db.query.academicYearsTable.findMany({
    where: eq(academicYearsTable.isActive, true),
    orderBy: [asc(academicYearsTable.year)],
    with: {
      classTypes: {
        where: (ct, { eq }) => eq(ct.isActive, true),
        columns: { name: true }
      }
    }
  });

  const institutes = await db.query.institutesTable.findMany({
    with: {
      timetables: {
        orderBy: [asc(timetablesTable.day)]
      }
    }
  });

  const timestamp = new Date().getTime();
  const heroContent = await getLandingPageContent('hero');
  const heroData = heroContent.success ? heroContent.data : null;

  const bannerContent = await getLandingPageContent('banners');
  const bannerData = bannerContent.success ? bannerContent.data : null;

  const aboutContent = await getLandingPageContent('about');
  const aboutData = aboutContent.success ? aboutContent.data : null;

  const hallOfFameContent = await getLandingPageContent('hall-of-fame');
  const isHallOfFameEnabled = hallOfFameContent.success && hallOfFameContent.data ? hallOfFameContent.data.isEnabled !== false : true;

  return (
    <div className="min-h-screen bg-black font-sans selection:bg-yellow-500 selection:text-black">
      <div className="absolute top-0 left-0 right-0 z-50">
        <Navbar isHallOfFameEnabled={isHallOfFameEnabled} />
      </div>

      <main>
        <HeroSection content={heroData} timestamp={timestamp} />
        <AboutSection content={aboutData} />
        <ExamResultsTeaser />
        <CoursesSection years={years} whatsappNumber={process.env.WHATSAPP_NUMBER || ''} />
        <TimetableSection institutes={institutes} />
        <ModernFeaturesSection />
        {/* <FreeLessonsSection /> */}
        <BannerSection content={bannerData} />
        <TestimonialsSection />
      </main>

      <FooterSection />
    </div>
  );
}
