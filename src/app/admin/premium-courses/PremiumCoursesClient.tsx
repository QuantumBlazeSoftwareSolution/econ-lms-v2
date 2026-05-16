"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Award, Search, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CourseList } from "@/components/admin/premium-courses/CourseList";
import { CourseForm } from "@/components/admin/premium-courses/CourseForm";
import { ResourceManager } from "@/components/admin/premium-courses/ResourceManager";

interface PremiumCoursesClientProps {
    initialCourses: any[];
}

export default function PremiumCoursesClient({ initialCourses }: PremiumCoursesClientProps) {
    const [courses, setCourses] = useState(initialCourses);
    const [searchQuery, setSearchQuery] = useState("");
    const [isAddingCourse, setIsAddingCourse] = useState(false);
    const [editingCourse, setEditingCourse] = useState<any>(null);
    const [managingResources, setManagingResources] = useState<any>(null);

    const filteredCourses = courses.filter(course =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleSuccess = () => {
        setIsAddingCourse(false);
        setEditingCourse(null);
        // In a real app, we might refetch or use a shared state. 
        // For now, since the server action revalidates, a full refresh or router.refresh() would work.
        window.location.reload(); 
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="relative overflow-hidden rounded-xl bg-linear-to-br from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] p-8 shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl" />
                
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-6">
                        <div className="h-16 w-16 rounded-xl bg-linear-to-br from-[#D4AF37] to-[#B5952F] flex items-center justify-center shadow-lg shadow-[#D4AF37]/30">
                            <Award className="w-8 h-8 text-[#1a1a1a]" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-white uppercase tracking-tight">Premium Courses</h1>
                            <p className="text-[#D4AF37] font-medium">Manage your high-ticket educational content</p>
                        </div>
                    </div>

                    <Button 
                        onClick={() => setIsAddingCourse(true)}
                        className="bg-[#D4AF37] hover:bg-[#F4C430] text-[#1a1a1a] font-black rounded-lg px-8 py-6 h-auto shadow-xl shadow-[#D4AF37]/20 flex items-center gap-2 transition-all transform hover:scale-105"
                    >
                        <Plus className="w-5 h-5" />
                        Create New Course
                    </Button>
                </div>
            </div>

            {/* Actions & Filters */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input 
                        placeholder="Search courses..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 rounded-lg border-gray-100 focus:border-[#D4AF37] transition-all"
                    />
                </div>
                
                <div className="flex items-center gap-3">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-widest px-3 border-r border-gray-100">
                        Total: {courses.length}
                    </div>
                    <div className="flex items-center gap-1">
                        <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                        <span className="text-xs font-black text-gray-900 uppercase">Premium Management</span>
                    </div>
                </div>
            </div>

            {/* Course List */}
            <CourseList 
                courses={filteredCourses} 
                onEdit={setEditingCourse}
                onManageResources={setManagingResources}
            />

            {/* Modals */}
            <AnimatePresence>
                {(isAddingCourse || editingCourse) && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-white rounded-xl p-8 max-w-2xl w-full shadow-2xl relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
                            
                            <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
                                {editingCourse ? "Edit Premium Course" : "Create Premium Course"}
                                <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                            </h2>

                            <CourseForm 
                                course={editingCourse}
                                onSuccess={handleSuccess}
                                onCancel={() => {
                                    setIsAddingCourse(false);
                                    setEditingCourse(null);
                                }}
                            />
                        </motion.div>
                    </div>
                )}

                {managingResources && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-xl p-10 max-w-5xl w-full shadow-2xl relative overflow-hidden max-h-[90vh] overflow-y-auto custom-scrollbar"
                        >
                            <ResourceManager 
                                course={managingResources}
                                onClose={() => setManagingResources(null)}
                            />
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
