'use server';

import { db } from '@/lib/db';
import { count, eq } from 'drizzle-orm';
import { 
    studentsTable, 
    resourcesTable, 
    academicYearsTable, 
    institutesTable, 
    hallOfFameTable 
} from '@/lib/db/schemas';

export async function getDashboardStats() {
    try {
        const [
            studentRes,
            resourceRes,
            yearRes,
            instituteRes,
            hallOfFameRes
        ] = await Promise.all([
            db.select({ count: count() }).from(studentsTable),
            db.select({ count: count() }).from(resourcesTable),
            db.select({ count: count() }).from(academicYearsTable).where(eq(academicYearsTable.isActive, true)),
            db.select({ count: count() }).from(institutesTable),
            db.select({ count: count() }).from(hallOfFameTable)
        ]);

        const studentCount = studentRes[0].count;
        const resourceCount = resourceRes[0].count;
        const yearCount = yearRes[0].count;
        const instituteCount = instituteRes[0].count;
        const hallOfFameCount = hallOfFameRes[0].count;

        return {
            success: true,
            data: {
                studentCount,
                resourceCount,
                yearCount,
                instituteCount,
                hallOfFameCount
            }
        };
    } catch (error) {
        console.error('Failed to fetch dashboard stats:', error);
        return { success: false, error: 'Failed to fetch dashboard stats' };
    }
}
