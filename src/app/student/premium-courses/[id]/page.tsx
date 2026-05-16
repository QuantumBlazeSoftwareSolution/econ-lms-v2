import { getCurrentUser } from "@/lib/actions/auth";
import { getPremiumCourseById } from "@/lib/actions/premium-courses";
import { redirect } from "next/navigation";
import { PremiumCourseContentClient } from "./PremiumCourseContentClient";

export default async function PremiumCourseDetailPage({ params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'student') {
    redirect("/login");
  }

  const result = await getPremiumCourseById(params.id);
  if (!result.success || !result.data) {
    redirect("/student/premium-courses");
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <PremiumCourseContentClient course={result.data as any} />
    </div>
  );
}
