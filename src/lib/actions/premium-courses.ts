"use server";

import { db } from "@/lib/db";
import { premiumCoursesTable, premiumPurchasesTable, premiumResourcesTable } from "@/lib/db/schemas";
import { eq, asc } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function getPremiumCourses() {
  try {
    const courses = await db.query.premiumCoursesTable.findMany({
      orderBy: [asc(premiumCoursesTable.order)],
    });

    return { success: true, data: courses };
  } catch (error) {
    console.error("Error fetching premium courses:", error);
    return { success: false, error: "Failed to fetch courses" };
  }
}

export async function upsertPremiumCourse(data: any) {
    try {
        const { id, ...rest } = data;
        
        if (id) {
            await db.update(premiumCoursesTable)
                .set({ ...rest, updatedAt: new Date() })
                .where(eq(premiumCoursesTable.id, id));
        } else {
            await db.insert(premiumCoursesTable)
                .values(rest);
        }

        revalidatePath('/admin/premium-courses');
        revalidatePath('/student/premium-courses');
        return { success: true };
    } catch (error) {
        console.error("Error upserting premium course:", error);
        return { success: false, error: "Failed to save course" };
    }
}

export async function deletePremiumCourse(id: string) {
    try {
        await db.delete(premiumCoursesTable).where(eq(premiumCoursesTable.id, id));
        revalidatePath('/admin/premium-courses');
        revalidatePath('/student/premium-courses');
        return { success: true };
    } catch (error) {
        console.error("Error deleting premium course:", error);
        return { success: false, error: "Failed to delete course" };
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

export async function getPremiumCourseById(id: string) {
  try {
    const course = await db.query.premiumCoursesTable.findFirst({
      where: eq(premiumCoursesTable.id, id),
      with: {
        resources: {
          orderBy: [asc(premiumResourcesTable.order)],
        },
      },
    });

    return { success: true, data: course };
  } catch (error) {
    console.error("Error fetching premium course detail:", error);
    return { success: false, error: "Failed to fetch course details" };
  }
}

export async function upsertPremiumResource(data: any) {
    try {
        const { id, ...rest } = data;

        if (id) {
            await db.update(premiumResourcesTable)
                .set({ ...rest, updatedAt: new Date() })
                .where(eq(premiumResourcesTable.id, id));
        } else {
            await db.insert(premiumResourcesTable)
                .values(rest);
        }

        const resource = id 
            ? await db.query.premiumResourcesTable.findFirst({ where: eq(premiumResourcesTable.id, id) })
            : null;
        
        const courseId = rest.courseId || resource?.courseId;

        if (courseId) {
            revalidatePath(`/student/premium-courses/${courseId}`);
        }
        
        return { success: true };
    } catch (error) {
        console.error("Error upserting premium resource:", error);
        return { success: false, error: "Failed to save resource" };
    }
}

export async function deletePremiumResource(id: string) {
    try {
        const resource = await db.query.premiumResourcesTable.findFirst({
            where: eq(premiumResourcesTable.id, id)
        });

        await db.delete(premiumResourcesTable).where(eq(premiumResourcesTable.id, id));

        if (resource?.courseId) {
            revalidatePath(`/student/premium-courses/${resource.courseId}`);
        }

        return { success: true };
    } catch (error) {
        console.error("Error deleting premium resource:", error);
        return { success: false, error: "Failed to delete resource" };
    }
}
