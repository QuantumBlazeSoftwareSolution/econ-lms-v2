'use server';

import { db } from '@/lib/db';
import { institutesTable, timetablesTable } from '@/lib/db/schemas';
import { eq, asc } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

// Institute Actions
export async function getInstitutes() {
    try {
        const institutes = await db.query.institutesTable.findMany({
            with: {
                timetables: {
                    orderBy: [
                        asc(timetablesTable.day),
                        asc(timetablesTable.startTime)
                    ]
                }
            },
            orderBy: [asc(institutesTable.name)]
        });

        return { success: true, data: institutes };
    } catch (error) {
        console.error('Failed to fetch institutes:', error);
        return { success: false, error: 'Failed to fetch institutes' };
    }
}

export async function createInstitute(data: {
    name: string;
    location: string;
}) {
    try {
        const [institute] = await db.insert(institutesTable).values({
            name: data.name,
            location: data.location,
        }).returning();

        revalidatePath('/admin/timetable');
        return { success: true, data: institute };
    } catch (error) {
        console.error('Failed to create institute:', error);
        return { success: false, error: 'Failed to create institute' };
    }
}

export async function updateInstitute(id: string, data: {
    name?: string;
    location?: string;
}) {
    try {
        const [institute] = await db.update(institutesTable)
            .set({
                ...data,
                updatedAt: new Date(),
            })
            .where(eq(institutesTable.id, id))
            .returning();

        revalidatePath('/admin/timetable');
        return { success: true, data: institute };
    } catch (error) {
        console.error('Failed to update institute:', error);
        return { success: false, error: 'Failed to update institute' };
    }
}

export async function deleteInstitute(id: string) {
    try {
        await db.delete(institutesTable)
            .where(eq(institutesTable.id, id));

        revalidatePath('/admin/timetable');
        return { success: true };
    } catch (error) {
        console.error('Failed to delete institute:', error);
        return { success: false, error: 'Failed to delete institute' };
    }
}

// Timetable Actions
export async function createTimetable(data: {
    instituteId: string;
    day: string;
    startTime: string;
    endTime: string;
    academicYear: string;
}) {
    try {
        const [timetable] = await db.insert(timetablesTable).values({
            instituteId: data.instituteId,
            day: data.day,
            startTime: data.startTime,
            endTime: data.endTime,
            academicYear: data.academicYear,
        }).returning();

        revalidatePath('/admin/timetable');
        return { success: true, data: timetable };
    } catch (error) {
        console.error('Failed to create timetable:', error);
        return { success: false, error: 'Failed to create timetable' };
    }
}

export async function updateTimetable(id: string, data: {
    day?: string;
    startTime?: string;
    endTime?: string;
    academicYear?: string;
}) {
    try {
        const [timetable] = await db.update(timetablesTable)
            .set({
                ...data,
                updatedAt: new Date(),
            })
            .where(eq(timetablesTable.id, id))
            .returning();

        revalidatePath('/admin/timetable');
        return { success: true, data: timetable };
    } catch (error) {
        console.error('Failed to update timetable:', error);
        return { success: false, error: 'Failed to update timetable' };
    }
}

export async function deleteTimetable(id: string) {
    try {
        await db.delete(timetablesTable)
            .where(eq(timetablesTable.id, id));

        revalidatePath('/admin/timetable');
        return { success: true };
    } catch (error) {
        console.error('Failed to delete timetable:', error);
        return { success: false, error: 'Failed to delete timetable' };
    }
}
