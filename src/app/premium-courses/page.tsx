import { getPremiumCourses } from "@/lib/actions/premium-courses";
import { Metadata } from "next";
import { PremiumCoursesClient } from "./PremiumCoursesClient";
import { Navbar } from "@/components/Navbar";
import { FooterSection } from "@/components/landing/FooterSection";
import { getLandingPageContent } from "@/lib/actions/content";

export const metadata: Metadata = {
  title: "Premium Courses | Quality Econ",
  description: "Advanced Economics units and topics for A/L students. Master complex concepts with ease.",
};

export default async function PremiumCoursesPage() {
  const result = await getPremiumCourses();
  const initialCourses = result.success && result.data ? result.data : [];

  const hallOfFameContent = await getLandingPageContent('hall-of-fame');
  const isHallOfFameEnabled = hallOfFameContent.success && hallOfFameContent.data ? hallOfFameContent.data.isEnabled !== false : true;

  return (
    <div className="min-h-screen bg-black font-sans selection:bg-yellow-500 selection:text-black">
      <div className="absolute top-0 left-0 right-0 z-50">
        <Navbar isHallOfFameEnabled={isHallOfFameEnabled} />
      </div>

      <main className="min-h-screen bg-[#050505]">
        <PremiumCoursesClient initialCourses={initialCourses} />
      </main>

      <FooterSection />
    </div>
  );
}
