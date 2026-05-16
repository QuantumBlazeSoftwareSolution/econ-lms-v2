"use server";

import { db } from "@/lib/db";
import { premiumCoursesTable, premiumPurchasesTable } from "@/lib/db/schemas";
import { eq, asc } from "drizzle-orm";

export async function getPremiumCourses() {
  try {
    const courses = await db.query.premiumCoursesTable.findMany({
      where: eq(premiumCoursesTable.isActive, true),
      orderBy: [asc(premiumCoursesTable.order)],
    });

    return { success: true, data: courses };
  } catch (error) {
    console.error("Error fetching premium courses:", error);
    return { success: false, error: "Failed to fetch courses" };
  }
}

export async function getStudentPremiumPurchases(studentId: string) {
  try {
    const purchases = await db.query.premiumPurchasesTable.findMany({
      where: eq(premiumPurchasesTable.studentId, studentId),
      with: {
        course: true,
      },
    });

    return { success: true, data: purchases };
  } catch (error) {
    console.error("Error fetching student purchases:", error);
    return { success: false, error: "Failed to fetch purchases" };
  }
}
