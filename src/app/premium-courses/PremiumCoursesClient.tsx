"use client";

import { motion } from "framer-motion";
import { PremiumCourseCard } from "@/components/landing/PremiumCourseCard";
import { EnrollmentModal } from "@/components/landing/EnrollmentModal";
import { useState } from "react";
import { Award, Zap, ShieldCheck } from "lucide-react";

import { PremiumCourse } from "@/lib/db/schemas";

interface PremiumCoursesClientProps {
  initialCourses: PremiumCourse[];
}

export function PremiumCoursesClient({ initialCourses }: PremiumCoursesClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<any>(null);

  const handleEnroll = (course: any) => {
    setSelectedCourse({
      year: course.title, // Mapping title to 'year' prop for the existing modal
    });
    setIsModalOpen(true);
  };

  return (
    <div className="pb-24">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 font-doodle tracking-tight">
              Master Economics with <br />
              <span className="text-yellow-500">Premium Units</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
              ඔබට අපහසු විශය කොටස් පමණක් තෝරාගෙන ඉගෙනීමට දැන් අවස්ථාව ඇත.
              සෑම unit එකක් සමඟම සවිස්තරාත්මක නිබන්ධන සහ ප්‍රශ්න පත්‍ර සාකච්ඡා ඇතුලත් වේ.
            </p>
          </motion.div>

          {/* Feature Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-8 mt-16"
          >
            <div className="flex items-center gap-3 text-gray-300">
              <ShieldCheck className="w-6 h-6 text-yellow-500" />
              <span className="font-medium">Lifetime Support</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <Award className="w-6 h-6 text-yellow-500" />
              <span className="font-medium">Expert Guidance</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <Zap className="w-6 h-6 text-yellow-500" />
              <span className="font-medium">Instant Access</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {initialCourses.length > 0 ? (
            initialCourses.map((course, index) => (
              <PremiumCourseCard
                key={course.id}
                course={course}
                onEnroll={handleEnroll}
              />
            ))
          ) : (
            // Placeholder if no courses
            <div className="col-span-full py-20 text-center border border-dashed border-gray-800 rounded-3xl">
              <Award className="w-16 h-16 text-gray-700 mx-auto mb-4" />
              <p className="text-gray-500 text-xl">No premium units available at the moment.</p>
              <p className="text-gray-600 mt-2">New courses are coming soon. Stay tuned!</p>
            </div>
          )}
        </motion.div>
      </section>

      {/* Enrollment Modal */}
      {selectedCourse && (
        <EnrollmentModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          batch={selectedCourse.year}
          whatsappNumber="+94788056838" // Using the number from footer
        />
      )}
    </div>
  );
}
