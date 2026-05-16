'use client';

import { motion } from 'framer-motion';
import {
    Sparkles, TrendingUp, Users, MessageSquare, BarChart3, Bell,
    Calendar, Award, FileCheck, Video, Brain, Zap, Target, Globe,
    Shield, Smartphone, Clock, DollarSign, BookOpen, GraduationCap, Mail, Phone, Star, Rocket,
    Send, Lock, CreditCard, UserCheck, Receipt, FileSpreadsheet
} from 'lucide-react';

const upcomingFeatures = [
    {
        category: "Mobile Ecosystem",
        icon: Smartphone,
        features: [
            {
                title: "Student Mobile App",
                description: "Premium iOS and Android apps for students with offline video lessons, quiz participation, and resource downloads.",
                icon: Smartphone,
                impact: "High",
            },
            {
                title: "Teacher Management App",
                description: "Dedicated app for teachers to manage classes, mark attendance, and broadcast notifications on-the-go.",
                icon: Shield,
                impact: "High",
            },
            {
                title: "In-App Push Notifications",
                description: "Direct real-time engagement with students via personalized push notifications for new content and reminders.",
                icon: Bell,
                impact: "High",
            }
        ]
    },
    {
        category: "Student Engagement",
        icon: Users,
        features: [
            {
                title: "Live Classes Integration",
                description: "Conduct real-time video classes with screen sharing, whiteboard, and recording capabilities",
                icon: Video,
                impact: "High",
            },
            {
                title: "Discussion Forums",
                description: "Enable students to ask questions, discuss topics, and collaborate with peers",
                icon: MessageSquare,
                impact: "High",
            },
            {
                title: "Gamification System",
                description: "Reward students with points, badges, and leaderboards to boost motivation",
                icon: Award,
                impact: "Medium",
            }
        ]
    },
    {
        category: "Assessment & Analytics",
        icon: BarChart3,
        features: [
            {
                title: "Advanced Analytics Dashboard",
                description: "Track student performance, engagement metrics, and learning patterns with AI insights",
                icon: TrendingUp,
                impact: "High",
            },
            {
                title: "Auto-Grading System",
                description: "Automatically grade quizzes and assignments with detailed feedback generation",
                icon: FileCheck,
                impact: "High",
            },
            {
                title: "Progress Reports",
                description: "Generate comprehensive PDF reports for students and parents with performance insights",
                icon: Target,
                impact: "Medium",
            }
        ]
    },
    {
        category: "Communication & Notifications",
        icon: Bell,
        features: [
            {
                title: "Smart Notifications",
                description: "Push notifications for assignments, announcements, and upcoming classes",
                icon: Bell,
                impact: "High",
            },
            {
                title: "WhatsApp Integration",
                description: "Send automated reminders and updates directly to students' WhatsApp",
                icon: MessageSquare,
                impact: "High",
            },
            {
                title: "Email Campaigns",
                description: "Create and schedule email campaigns for announcements and marketing",
                icon: Globe,
                impact: "Medium",
            }
        ]
    },
    {
        category: "Content & Learning",
        icon: BookOpen,
        features: [
            {
                title: "AI Content Generator",
                description: "Generate quizzes, flashcards, and study materials using AI from your lessons",
                icon: Brain,
                impact: "High",
            },
            {
                title: "Interactive Simulations",
                description: "Create interactive economic simulations and case studies for better understanding",
                icon: Zap,
                impact: "Medium",
            }
        ]
    },
    {
        category: "Email & Communication Automation",
        icon: Send,
        features: [
            {
                title: "Welcome Email Automation",
                description: "Automatically send personalized welcome emails to new students with credentials",
                icon: Mail,
                impact: "High",
            },
            {
                title: "Class Assignment Notifications",
                description: "Instant email notifications when students are assigned to new classes",
                icon: Bell,
                impact: "High",
            },
            {
                title: "Resource Upload Alerts",
                description: "Notify students via email when new resources are uploaded to their classes",
                icon: FileCheck,
                impact: "Medium",
            },
            {
                title: "Weekly Digest Emails",
                description: "Automated weekly summary emails with upcoming classes and announcements",
                icon: Calendar,
                impact: "Medium",
            }
        ]
    },
    {
        category: "Security & Rate Limiting",
        icon: Lock,
        features: [
            {
                title: "OTP Rate Limiting",
                description: "Prevent spam by limiting OTP requests per email/phone with cooldown periods",
                icon: Shield,
                impact: "High",
            },
            {
                title: "Login Attempt Protection",
                description: "Block accounts after multiple failed login attempts with automatic unlock",
                icon: Lock,
                impact: "High",
            },
            {
                title: "API Rate Limiting",
                description: "Protect your system from abuse with intelligent rate limiting on all API endpoints",
                icon: Zap,
                impact: "Medium",
            }
        ]
    },
    {
        category: "Payment & Billing System",
        icon: CreditCard,
        features: [
            {
                title: "Online Payment Integration",
                description: "Accept payments via credit card, debit card, and digital wallets",
                icon: CreditCard,
                impact: "High",
            },
            {
                title: "Payment History & Tracking",
                description: "Complete payment history with filtering, search, and export capabilities",
                icon: Receipt,
                impact: "High",
            },
            {
                title: "Automated Invoice Generation",
                description: "Generate professional PDF invoices automatically with custom branding",
                icon: FileSpreadsheet,
                impact: "Medium",
            },
            {
                title: "Payment Reminders",
                description: "Automated email and SMS reminders for pending payments and due dates",
                icon: Bell,
                impact: "Medium",
            }
        ]
    },
    {
        category: "Attendance Management",
        icon: UserCheck,
        features: [
            {
                title: "Digital Attendance Marking",
                description: "Mark student attendance digitally with present/absent/late status",
                icon: UserCheck,
                impact: "High",
            },
            {
                title: "Attendance Reports & Analytics",
                description: "Generate detailed attendance reports with visual analytics",
                icon: BarChart3,
                impact: "High",
            },
            {
                title: "Student Attendance Dashboard",
                description: "Students can view their own attendance history, percentage, and trends",
                icon: TrendingUp,
                impact: "Medium",
            },
            {
                title: "Attendance Alerts",
                description: "Automatic notifications to parents when student attendance falls below threshold",
                icon: Bell,
                impact: "Medium",
            }
        ]
    }
];

const impactColors = {
    High: "bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]/20",
    Medium: "bg-gray-800 text-gray-400 border-gray-700",
    Low: "bg-gray-900 text-gray-500 border-gray-800"
};

interface NextImprovementsClientProps {
    contact: {
        email: string;
        phone: string;
    };
}

export default function NextImprovementsClient({ contact }: NextImprovementsClientProps) {
    const totalFeaturesCount = upcomingFeatures.reduce((acc, cat) => acc + cat.features.length, 0);
    const categoriesCount = upcomingFeatures.length;
    const highImpactCount = upcomingFeatures.reduce((acc, cat) => acc + cat.features.filter(f => f.impact === 'High').length, 0);

    const stats = [
        { label: "Total Features", value: `${totalFeaturesCount}+`, icon: Sparkles },
        { label: "Categories", value: categoriesCount.toString(), icon: Target },
        { label: "High Impact", value: highImpactCount.toString(), icon: TrendingUp }
    ];

    return (
        <div className="min-h-screen bg-[#0a0a0a] p-8 md:p-12">
            <div className="space-y-10 pb-16">
                {/* Hero Header */}
                <div className="relative overflow-hidden rounded-xl bg-linear-to-br from-[#1a1a1a] to-[#0a0a0a] p-12 border border-gray-800">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-3xl" />
                    </div>

                    <div className="relative z-10 text-center max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-900/50 border border-gray-800 mb-6 backdrop-blur-sm">
                                <Star className="w-4 h-4 text-[#D4AF37]" />
                                <span className="text-gray-400 text-xs font-bold tracking-widest uppercase">Premium Improvements Roadmap</span>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
                                Professional <span className="text-[#D4AF37]">LMS Expansion</span>
                            </h1>

                            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
                                Transform your platform into an industry-leading educational hub with these premium features. Each module is crafted for maximum student impact.
                            </p>

                            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20">
                                <Rocket className="w-5 h-5 text-[#D4AF37]" />
                                <span className="text-[#D4AF37] font-bold text-sm">Enterprise-Grade Features • Custom Pricing</span>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-[#111111] rounded-xl p-8 border border-gray-800 hover:border-[#D4AF37]/30 transition-all group"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-lg bg-gray-900 flex items-center justify-center border border-gray-800 group-hover:bg-[#D4AF37]/10 group-hover:border-[#D4AF37]/30 transition-all">
                                        <Icon className="w-6 h-6 text-[#D4AF37]" />
                                    </div>
                                    <div>
                                        <div className="text-3xl font-black text-white">{stat.value}</div>
                                        <div className="text-xs font-medium text-gray-500 uppercase tracking-widest">{stat.label}</div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Categories */}
                <div className="space-y-8">
                    {upcomingFeatures.map((category, categoryIndex) => {
                        const CategoryIcon = category.icon;
                        return (
                            <motion.div
                                key={category.category}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: categoryIndex * 0.05 }}
                                className="space-y-6"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center border border-gray-800">
                                        <CategoryIcon className="w-5 h-5 text-[#D4AF37]" />
                                    </div>
                                    <h2 className="text-xl font-bold text-white uppercase tracking-wider">{category.category}</h2>
                                    <div className="h-px flex-1 bg-gray-800" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {category.features.map((feature, featureIndex) => {
                                        const FeatureIcon = feature.icon;
                                        return (
                                            <div
                                                key={feature.title}
                                                className="group bg-[#111111] rounded-xl p-6 border border-gray-800 hover:border-[#D4AF37]/50 transition-all flex flex-col h-full"
                                            >
                                                <div className="flex justify-between items-start mb-6">
                                                    <div className="w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center border border-gray-800 group-hover:bg-[#D4AF37]/10 transition-colors">
                                                        <FeatureIcon className="w-5 h-5 text-gray-400 group-hover:text-[#D4AF37]" />
                                                    </div>
                                                    <span className={`text-[10px] px-2 py-0.5 rounded-md border font-black uppercase tracking-tighter ${impactColors[feature.impact as keyof typeof impactColors]}`}>
                                                        {feature.impact}
                                                    </span>
                                                </div>

                                                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                                                    {feature.title}
                                                </h3>

                                                <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">
                                                    {feature.description}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Final CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative overflow-hidden rounded-xl bg-linear-to-br from-[#1a1a1a] to-[#0a0a0a] p-12 text-center border border-[#D4AF37]/30"
                >
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <Sparkles className="w-12 h-12 text-[#D4AF37] mx-auto mb-6" />
                        
                        <h2 className="text-3xl font-black text-white mb-4 uppercase tracking-tight">
                            Build Your Dream LMS
                        </h2>

                        <p className="text-gray-400 mb-10 text-lg leading-relaxed">
                            These features are available for custom implementation. Contact me to prioritize the modules that matter most to your business.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <motion.a
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                href={`mailto:${contact.email}`}
                                className="px-8 py-4 bg-[#D4AF37] text-black rounded-lg font-bold text-sm hover:bg-[#F4C430] transition-all flex items-center justify-center gap-2"
                            >
                                <Mail className="w-5 h-5" />
                                Email Developer
                            </motion.a>

                            <motion.a
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                href={`https://wa.me/${contact.phone}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-4 bg-transparent text-white rounded-lg font-bold text-sm border border-gray-700 hover:border-[#D4AF37] transition-all flex items-center justify-center gap-2"
                            >
                                <Phone className="w-5 h-5 text-[#D4AF37]" />
                                WhatsApp Me
                            </motion.a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
