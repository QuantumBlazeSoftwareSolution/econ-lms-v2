"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, User, Award } from "lucide-react";
import Image from "next/image";

interface PremiumCourseCardProps {
  course: {
    id: string;
    title: string;
    description: string;
    price: number;
    oldPrice?: number | null;
    imageUrl?: string | null;
    teacherName: string;
    duration: string;
  };
  onEnroll: (course: any) => void;
  variant?: 'light' | 'dark';
}

export function PremiumCourseCard({ course, onEnroll, variant = 'dark' }: PremiumCourseCardProps) {
  const isDark = variant === 'dark';

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className={`group relative rounded-3xl overflow-hidden border transition-all duration-500 shadow-xl flex flex-col h-full ${
        isDark 
          ? "bg-gray-900/40 backdrop-blur-xl border-white/10 hover:border-yellow-500/50" 
          : "bg-white border-gray-100 hover:border-yellow-500/50"
      }`}
    >
      {/* Course Image */}
      <div className="relative aspect-video overflow-hidden">
        {course.imageUrl ? (
          <Image
            src={course.imageUrl}
            alt={course.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className={`absolute inset-0 flex items-center justify-center ${
            isDark ? "bg-linear-to-br from-gray-800 to-black" : "bg-gray-50"
          }`}>
            <Award className={`w-16 h-16 ${isDark ? "text-yellow-500/20" : "text-yellow-500/40"}`} />
          </div>
        )}
        <div className={`absolute inset-0 opacity-60 ${
          isDark ? "bg-linear-to-t from-gray-950" : "bg-linear-to-t from-black/20"
        }`} />
        
        {/* Price Tag */}
        <div className="absolute bottom-4 left-4">
          <div className={`${
            isDark ? "bg-black/60 border-white/10" : "bg-white/80 border-gray-200"
          } backdrop-blur-md px-4 py-2 rounded-full border shadow-xl`}>
            <div className="flex items-baseline gap-2">
              <span className="text-yellow-600 font-bold text-lg">LKR {course.price}</span>
              {course.oldPrice && (
                <span className="text-gray-400 text-xs line-through">LKR {course.oldPrice}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8 flex flex-col flex-1">
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 bg-yellow-500/10 text-yellow-600 text-[10px] font-bold uppercase tracking-wider rounded-md border border-yellow-500/20">
              Premium Unit
            </span>
          </div>
          <h3 className={`text-xl font-bold mb-3 group-hover:text-yellow-600 transition-colors line-clamp-2 ${
            isDark ? "text-white" : "text-gray-900"
          }`}>
            {course.title}
          </h3>
          <p className={`text-sm leading-relaxed line-clamp-3 mb-6 ${
            isDark ? "text-gray-400" : "text-gray-500"
          }`}>
            {course.description}
          </p>
        </div>

        {/* Meta Info */}
        <div className="mt-auto space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className={`flex items-center gap-2 text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>
              <User className="w-4 h-4 text-yellow-600" />
              <span>{course.teacherName}</span>
            </div>
            <div className={`flex items-center gap-2 text-xs justify-end ${isDark ? "text-gray-400" : "text-gray-500"}`}>
              <Clock className="w-4 h-4 text-yellow-600" />
              <span>{course.duration}</span>
            </div>
          </div>

          <Button
            onClick={() => onEnroll(course)}
            className="w-full h-14 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-2xl transition-all duration-300 shadow-lg shadow-yellow-500/10 group/btn"
          >
            Enroll Now
            <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>

      {/* Hover Glow */}
      <div className="absolute inset-0 bg-yellow-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </motion.div>
  );
}
