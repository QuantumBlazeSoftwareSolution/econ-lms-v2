"use client";

import { useState } from "react";
import { 
    PlayCircle, 
    FileText, 
    Download, 
    Clock, 
    ChevronRight, 
    ArrowLeft,
    Video,
    FileType,
    Sparkles,
    CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";

interface PremiumResource {
    id: string;
    title: string;
    description: string | null;
    type: 'VIDEO' | 'PDF' | 'QUIZ' | 'PAST_PAPER';
    url: string;
    thumbnailUrl: string | null;
    duration: string | null;
    order: number;
}

interface PremiumCourseContentClientProps {
    course: {
        id: string;
        title: string;
        description: string;
        resources: PremiumResource[];
    };
}

export function PremiumCourseContentClient({ course }: PremiumCourseContentClientProps) {
    const [selectedTab, setSelectedTab] = useState<'videos' | 'materials'>('videos');

    const videos = course.resources.filter(r => r.type === 'VIDEO');
    const materials = course.resources.filter(r => r.type !== 'VIDEO');

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col gap-6">
                <Link 
                    href="/student/premium-courses" 
                    className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors w-fit group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm font-medium">Back to My Courses</span>
                </Link>

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
                    <div className="space-y-4 max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-50 text-yellow-700 rounded-full border border-yellow-100">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span className="text-[10px] font-bold uppercase tracking-wider">Premium Course</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">
                            {course.title}
                        </h1>
                        <p className="text-gray-500 leading-relaxed">
                            {course.description}
                        </p>
                    </div>
                    
                    <div className="flex bg-gray-50 p-1.5 rounded-2xl border border-gray-100 w-fit">
                        <button
                            onClick={() => setSelectedTab('videos')}
                            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                                selectedTab === 'videos' 
                                ? "bg-white text-gray-900 shadow-sm border border-gray-100" 
                                : "text-gray-500 hover:text-gray-700"
                            }`}
                        >
                            Videos
                        </button>
                        <button
                            onClick={() => setSelectedTab('materials')}
                            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                                selectedTab === 'materials' 
                                ? "bg-white text-gray-900 shadow-sm border border-gray-100" 
                                : "text-gray-500 hover:text-gray-700"
                            }`}
                        >
                            Course Materials
                        </button>
                    </div>
                </div>
            </div>

            {/* Content Area */}
            <div className="grid grid-cols-1 gap-8">
                {selectedTab === 'videos' ? (
                    <div className="space-y-12 pl-4">
                        <div className="relative">
                            {/* Timeline Line */}
                            <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-linear-to-b from-yellow-200 via-yellow-100 to-transparent" />

                            <div className="space-y-8">
                                {videos.length > 0 ? videos.map((video, index) => (
                                    <motion.div 
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        key={video.id} 
                                        className="relative flex gap-8 group"
                                    >
                                        {/* Number Dot */}
                                        <div className="relative z-10 flex-shrink-0">
                                            <div className="w-12 h-12 rounded-2xl bg-white border-2 border-yellow-500 flex items-center justify-center text-gray-900 font-black shadow-lg group-hover:bg-yellow-500 group-hover:text-white transition-all duration-300">
                                                {index + 1}
                                            </div>
                                        </div>

                                        {/* Video Card */}
                                        <div className="flex-1 bg-white rounded-3xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 group-hover:border-yellow-200">
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                                <div className="flex gap-4">
                                                    <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center flex-shrink-0 group-hover:bg-yellow-50 transition-colors">
                                                        <Video className="w-8 h-8 text-yellow-600" />
                                                    </div>
                                                    <div className="space-y-1">
                                                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-yellow-600 transition-colors">
                                                            {video.title}
                                                        </h3>
                                                        <p className="text-sm text-gray-500 line-clamp-1">
                                                            {video.description || "Video lesson for this module"}
                                                        </p>
                                                        <div className="flex items-center gap-4 pt-2">
                                                            <div className="flex items-center gap-1.5 text-xs text-gray-400">
                                                                <Clock className="w-3.5 h-3.5 text-yellow-500" />
                                                                <span>{video.duration || "N/A"}</span>
                                                            </div>
                                                            <div className="flex items-center gap-1.5 text-xs text-gray-400">
                                                                <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                                                                <span>Unlocked</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                
                                                <Button 
                                                    onClick={() => window.open(video.url, '_blank')}
                                                    className="bg-[#1a1a1a] hover:bg-black text-white rounded-2xl px-8 h-12 flex items-center gap-2 group/btn shadow-lg"
                                                >
                                                    Watch Video
                                                    <PlayCircle className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                                                </Button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )) : (
                                    <div className="text-center py-20 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
                                        <Video className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                        <h3 className="text-lg font-medium text-gray-900">No videos available yet</h3>
                                        <p className="text-gray-500 mt-2">Check back soon for content updates.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {materials.length > 0 ? materials.map((item, index) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                key={item.id}
                                className="bg-white rounded-3xl border border-gray-100 p-6 flex items-center justify-between group hover:border-yellow-200 transition-all shadow-sm"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center group-hover:bg-yellow-50 transition-colors">
                                        <FileType className="w-7 h-7 text-yellow-600" />
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="font-bold text-gray-900">{item.title}</h3>
                                        <div className="flex items-center gap-3">
                                            <span className="text-[10px] font-black bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md uppercase tracking-wider">
                                                {item.type}
                                            </span>
                                            <span className="text-xs text-gray-400">PDF Document</span>
                                        </div>
                                    </div>
                                </div>
                                <Button 
                                    variant="ghost" 
                                    size="icon"
                                    onClick={() => window.open(item.url, '_blank')}
                                    className="w-12 h-12 rounded-2xl bg-gray-50 hover:bg-yellow-500 hover:text-white text-gray-400 transition-all group-hover:scale-110"
                                >
                                    <Download className="w-5 h-5" />
                                </Button>
                            </motion.div>
                        )) : (
                            <div className="col-span-full text-center py-20 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
                                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-gray-900">No materials yet</h3>
                                <p className="text-gray-500 mt-2">Study materials will appear here once uploaded.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
