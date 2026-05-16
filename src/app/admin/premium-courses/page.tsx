import { getPremiumCourses } from "@/lib/actions/premium-courses";
import PremiumCoursesClient from "./PremiumCoursesClient";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { asc } from "drizzle-orm";
import { premiumCoursesTable, premiumResourcesTable } from "@/lib/db/schemas";

export const metadata = {
    title: "Premium Courses Management | Teacher Panel",
    description: "Create and manage high-end educational courses and resources.",
};

export default async function AdminPremiumCoursesPage() {
    // Fetch courses with resources using db directly for better control here
    const courses = await db.query.premiumCoursesTable.findMany({
        orderBy: [asc(premiumCoursesTable.order)],
        with: {
            resources: {
                orderBy: [asc(premiumResourcesTable.order)],
            }
        }
    });

    return (
        <div className="container mx-auto">
            <PremiumCoursesClient initialCourses={courses} />
        </div>
    );
}
