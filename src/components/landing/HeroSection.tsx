"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";


interface HeroSectionProps {
    content?: any;
    timestamp?: number;
}

const HERO_IMAGES = [
    "/uploads/hero-1.png",
    "/uploads/hero-2.png",
    "/uploads/hero-3.png"
];

export function HeroSection({ content, timestamp = 0 }: HeroSectionProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const sectionRef = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"]
    });

    // Parallax transforms
    const contentY = useTransform(scrollYProgress, [0, 1], [0, -150]);
    const imageY = useTransform(scrollYProgress, [0, 1], [0, -80]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    // Default values if content is missing
    const defaults = {
        description: 'දිවයිනේ ප්‍රථම ශ්‍රේණිගත කරුවන් බිහිකරන ලද ඔප්පු වූ ඉතිහාසයක් ඇති වඩාත්ම සවිස්තරාත්මක ආර්ථික විද්‍යා අධ්‍යාපනය අත්විඳින්න. විශිෂ්ටත්වයේ සම්මේලනයට එක්වන්න.',
        studentCount: '5000+',
        rankCount: '100+',
        expCount: '10+',
        teacherName: 'Krishan Kashthuriarachchi',
        teacherTitle: 'B.Sc. Economics (Sp.) University of Colombo',
        teacherImage: null
    };

    const data = { ...defaults, ...content };

    const teacherImageUrl = data.teacherImage ? `${data.teacherImage}${timestamp ? `?t=${timestamp}` : ''}` : null;

    return (
        <section ref={sectionRef} className="relative min-h-screen bg-[#050505] text-white overflow-hidden flex items-center">
            {/* Background Image Carousel */}
            <div className="absolute inset-0 z-0">
                <AnimatePresence initial={false}>
                    <motion.div
                        key={currentImageIndex}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 0.4, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        // style={{ backgroundImage: `url('${HERO_IMAGES[currentImageIndex]}')` }}
                        style={{ backgroundImage: `url('${HERO_IMAGES[currentImageIndex]}')` }}
                    />
                </AnimatePresence>
                {/* Overlay to ensure text readability and smooth transition to dark background */}
                <div className="absolute inset-0 bg-linear-to-b from-[#050505]/80 via-transparent to-[#050505] z-[1]" />
                <div className="absolute inset-0 bg-linear-to-r from-[#050505] via-[#050505]/60 to-transparent z-[1]" />
            </div>

            {/* Background Effects (Keeping them for extra depth) */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-yellow-600/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px]" />
            </div>

            <div className="container mx-auto px-4 z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-20">
                <motion.div
                    style={{ y: contentY, opacity }}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8"
                >
                    <h1 className="text-5xl md:text-7xl leading-tight font-impact">
                        <span>Quality </span>
                        <span className="font-fm-gemunu text-yellow-500 font-black text-6xl md:text-8xl">ම </span>
                        <span className="text-yellow-500 font-black">Econ</span>
                        <br />
                        <span className="text-3xl md:text-4xl font-normal text-gray-300 block mt-4">
                            For A/L Students
                        </span>
                    </h1>


                    <p className="text-lg text-gray-300 max-w-xl leading-relaxed drop-shadow-lg">
                        {data.description}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link href="/login">
                            <Button size="lg" className="h-14 px-8 text-lg bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-full w-full sm:w-auto shadow-xl shadow-yellow-500/20">
                                Join Class Now
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                        <Link href="/free-resources">
                            <Button variant="outline" size="lg" className="h-14 px-8 text-lg border-gray-700/50 bg-gray-900/50 text-gray-300 hover:border-yellow-500 hover:bg-yellow-500/10 hover:text-yellow-500 rounded-full w-full sm:w-auto transition-all duration-300 backdrop-blur-sm">
                                Join Free
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                    </div>

                    <div className="flex items-center gap-8 pt-8 border-t border-gray-800/50">
                        <div>
                            <p className="text-3xl font-bold text-white">{data.studentCount}</p>
                            <p className="text-sm text-gray-500 uppercase tracking-wider">Students</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">{data.rankCount}</p>
                            <p className="text-sm text-gray-500 uppercase tracking-wider">Island Ranks</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">{data.expCount}</p>
                            <p className="text-sm text-gray-500 uppercase tracking-wider">Years Exp.</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    style={{ y: imageY, opacity }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative hidden lg:block"
                >
                    <div className="relative z-10 w-full max-w-md mx-auto">
                        <div className="aspect-3/4 rounded-3xl overflow-hidden bg-linear-to-b from-gray-800 to-black border border-gray-800/50 relative group shadow-2xl">
                            {teacherImageUrl ? (
                                <div className={`absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700`} style={{ backgroundImage: `url(https://media.licdn.com/dms/image/v2/C4D03AQEVJH1UOzIj8A/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1598540807319?e=2147483647&v=beta&t=0ab-j0tAQMQLp-mH3OP-ofwHEQaj_rsRVK1EbC0RzHk)` }} />
                            ) : (
                                <div className="absolute inset-0 bg-[url(https://media.licdn.com/dms/image/v2/C4D03AQEVJH1UOzIj8A/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1598540807319?e=2147483647&v=beta&t=0ab-j0tAQMQLp-mH3OP-ofwHEQaj_rsRVK1EbC0RzHk)] bg-cover bg-center opacity-80 group-hover:scale-105 transition-transform duration-700" />
                            )}
                            <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-90" />

                            <div className="absolute bottom-8 left-8 right-8">
                                <div className="bg-black/40 backdrop-blur-xl p-4 rounded-xl border border-white/10 shadow-2xl">
                                    <p className="text-yellow-500 font-bold text-lg">{data.teacherName}</p>
                                    <p className="text-gray-300 text-sm">{data.teacherTitle}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-yellow-500/10 rounded-full animate-[spin_60s_linear_infinite]" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-dashed border-gray-800/30 rounded-full animate-[spin_80s_linear_infinite_reverse]" />
                </motion.div>
            </div>
        </section>
    );
}
