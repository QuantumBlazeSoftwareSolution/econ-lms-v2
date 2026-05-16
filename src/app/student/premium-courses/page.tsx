import { getCurrentUser } from "@/lib/actions/auth";
import { getPremiumCourses, getStudentPremiumPurchases } from "@/lib/actions/premium-courses";
import { redirect } from "next/navigation";
import { StudentPremiumCoursesClient } from "./StudentPremiumCoursesClient";

export default async function StudentPremiumCoursesPage() {
  const user = await getCurrentUser();

  if (!user || user.role !== 'student') {
    redirect("/login");
  }

  const [allCoursesRes, myPurchasesRes] = await Promise.all([
    getPremiumCourses(),
    getStudentPremiumPurchases(user.userId)
  ]);

  const allCourses = allCoursesRes.success ? allCoursesRes.data : [];
  const myPurchases = myPurchasesRes.success ? myPurchasesRes.data : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Premium Courses</h1>
        <p className="text-gray-500 mt-2">Access your purchased standalone units or browse new premium content.</p>
      </div>

      <StudentPremiumCoursesClient 
        allCourses={allCourses || []} 
        myPurchases={myPurchases || []} 
        user={user}
      />
    </div>
  );
}
