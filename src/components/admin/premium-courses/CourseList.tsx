"use client";

import { motion } from "framer-motion";
import { Edit2, Trash2, Video, FileText, Lock, Plus, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { deletePremiumCourse } from "@/lib/actions/premium-courses";
import { toast } from "sonner";

interface CourseListProps {
    courses: any[];
    onEdit: (course: any) => void;
    onManageResources: (course: any) => void;
}

export function CourseList({ courses, onEdit, onManageResources }: CourseListProps) {
    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this course? All associated resources will also be deleted.")) return;

        const result = await deletePremiumCourse(id);
        if (result.success) {
            toast.success("Course deleted successfully");
        } else {
            toast.error(result.error || "Failed to delete course");
        }
    };

    if (courses.length === 0) {
        return (
            <div className="text-center py-20 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
                <Lock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No premium courses yet</p>
                <p className="text-gray-400 text-sm mt-2">Start by creating your first premium course</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, index) => (
                <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl border border-gray-200 overflow-hidden group shadow-sm hover:shadow-md transition-all"
                >
                    {/* Thumbnail */}
                    <div className="relative h-48 bg-gray-100">
                        {course.imageUrl ? (
                            <Image
                                src={course.imageUrl}
                                alt={course.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        ) : (
                            <div className="flex items-center justify-center h-full">
                                <Lock className="w-12 h-12 text-gray-300" />
                            </div>
                        )}
                        <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm text-[#D4AF37] px-3 py-1 rounded-full text-xs font-bold border border-[#D4AF37]/30">
                            Rs. {course.price.toLocaleString()}
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 space-y-4">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                                {course.title}
                            </h3>
                            <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                                {course.description}
                            </p>
                        </div>

                        <div className="flex items-center gap-4 py-2 border-y border-gray-50 text-xs text-gray-500 font-medium">
                            <span className="flex items-center gap-1">
                                <Video className="w-3 h-3" />
                                {course.resources?.filter((r: any) => r.type === 'video').length || 0} Videos
                            </span>
                            <span className="flex items-center gap-1">
                                <FileText className="w-3 h-3" />
                                {course.resources?.filter((r: any) => r.type === 'pdf').length || 0} PDFs
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <Button 
                                onClick={() => onManageResources(course)}
                                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-lg"
                            >
                                <Plus className="w-4 h-4 mr-2" />
                                Resources
                            </Button>
                            <Button 
                                onClick={() => onEdit(course)}
                                size="icon"
                                variant="outline"
                                className="rounded-lg border-gray-200 text-gray-500 hover:text-[#D4AF37] hover:border-[#D4AF37]"
                            >
                                <Edit2 className="w-4 h-4" />
                            </Button>
                            <Button 
                                onClick={() => handleDelete(course.id)}
                                size="icon"
                                variant="outline"
                                className="rounded-lg border-gray-200 text-gray-500 hover:text-red-500 hover:border-red-500"
                            >
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
