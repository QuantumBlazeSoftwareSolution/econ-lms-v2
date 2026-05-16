"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PremiumCourseCard } from "@/components/landing/PremiumCourseCard";
import { PaymentStatusModal } from "@/components/landing/PaymentStatusModal";
import { generatePayhereData, verifyPaymentLocal } from "@/lib/actions/payhere";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { Award, BookOpen, ExternalLink, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface StudentPremiumCoursesClientProps {
  allCourses: any[];
  myPurchases: any[];
  user: any;
}

export function StudentPremiumCoursesClient({ allCourses, myPurchases, user }: StudentPremiumCoursesClientProps) {
  const [paymentStatus, setPaymentStatus] = useState<'success' | 'failed' | 'processing' | null>(null);
  const router = useRouter();

  const purchasedCourseIds = myPurchases.map(p => p.courseId);
  const availableCourses = allCourses.filter(c => !purchasedCourseIds.includes(c.id));

  const handleEnroll = async (course: any) => {
    setPaymentStatus('processing');
    try {
      const result = await generatePayhereData(
        course,
        user.userId,
        user.email,
        user.name,
        "0770000000"
      );

      if (result.success && result.data) {
        // @ts-ignore
        if (typeof window !== 'undefined' && window.payhere) {
            // @ts-ignore
            window.payhere.onCompleted = async function (orderId: string) {
              setPaymentStatus('processing');
              const result = await verifyPaymentLocal(orderId);
              if (result.success) {
                setPaymentStatus('success');
                router.refresh();
              } else {
                setPaymentStatus('failed');
              }
            };
            // @ts-ignore
            window.payhere.onDismissed = function () {
              setPaymentStatus(null);
            };
            // @ts-ignore
            window.payhere.onError = function (error: string) {
              setPaymentStatus('failed');
            };
    
            // @ts-ignore
            window.payhere.startPayment(result.data);
        } else {
            setPaymentStatus('failed');
        }
      } else {
        setPaymentStatus('failed');
      }
    } catch (error) {
      console.error("Payment error:", error);
      setPaymentStatus('failed');
    }
  };

  return (
    <div className="space-y-6">
      <Script src="https://www.payhere.lk/lib/payhere.js" strategy="lazyOnload" />
      <PaymentStatusModal status={paymentStatus} onClose={() => setPaymentStatus(null)} />

      <Tabs defaultValue={myPurchases.length > 0 ? "my-courses" : "browse"} className="w-full">
        <TabsList className="bg-white border border-gray-200 p-1 rounded-xl mb-8">
          <TabsTrigger value="my-courses" className="rounded-lg px-8 data-[state=active]:bg-[#D4AF37] data-[state=active]:text-white">
            My Purchases ({myPurchases.length})
          </TabsTrigger>
          <TabsTrigger value="browse" className="rounded-lg px-8 data-[state=active]:bg-[#D4AF37] data-[state=active]:text-white">
            Browse All ({availableCourses.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="my-courses" className="mt-0">
          {myPurchases.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myPurchases.map((purchase) => (
                <div key={purchase.id} className="bg-white rounded-xl border border-gray-100 p-6 transition-shadow relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-4">
                        <div className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                            Purchased
                        </div>
                   </div>
                   <div className="h-12 w-12 bg-yellow-100 rounded-xl flex items-center justify-center mb-6">
                        <Award className="text-yellow-700 w-6 h-6" />
                   </div>
                   <h3 className="text-lg font-bold text-gray-900 mb-2">{purchase.course.title}</h3>
                   <p className="text-gray-500 text-sm mb-6 line-clamp-2">{purchase.course.description}</p>
                   
                   <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                        <div className="text-xs text-gray-400">
                            Access: {purchase.course.duration}
                        </div>
                        <Link href={`/student/premium-courses/${purchase.courseId}`}>
                            <Button className="bg-[#1a1a1a] hover:bg-black text-white rounded-xl gap-2">
                                <PlayCircle className="w-4 h-4" />
                                Start Learning
                            </Button>
                        </Link>
                   </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
              <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No purchases yet</h3>
              <p className="text-gray-500 mt-2">Browse our premium courses to get started.</p>
              <Button 
                variant="outline" 
                className="mt-6 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white"
                onClick={() => document.querySelector('[value="browse"]')?.dispatchEvent(new MouseEvent('click', {bubbles:true}))}
              >
                Browse Courses
              </Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="browse" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableCourses.map((course) => (
              <PremiumCourseCard 
                key={course.id} 
                course={course} 
                onEnroll={handleEnroll}
                variant="light"
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
