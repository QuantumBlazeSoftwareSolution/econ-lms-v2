'use server';

import { db } from '@/lib/db';
import { academicYearsTable } from '@/lib/db/schemas';
import { count, eq, desc, asc } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { ensureClassTypes } from './classType';

export async function getYears() {
    try {
        const years = await db.query.academicYearsTable.findMany({
            orderBy: [desc(academicYearsTable.createdAt)],
            with: {
                classTypes: true
            }
        });

        // Map to match Prisma's structure for the UI
        const yearsWithCount = years.map(year => ({
            ...year,
            _count: { classTypes: year.classTypes.length }
        }));

        return { success: true, data: yearsWithCount };
    } catch (error) {
        console.error('Failed to fetch years:', error);
        return { success: false, error: 'Failed to fetch years' };
    }
}

export async function createYear(data: { year: string; description?: string }) {
    try {
        const [activeCountRes] = await db.select({ value: count() })
            .from(academicYearsTable)
            .where(eq(academicYearsTable.isActive, true));

        if (activeCountRes.value >= 3) {
            return { success: false, error: 'Maximum of 3 active years allowed. Please disable a year before creating a new one.' };
        }

        const [newYear] = await db.insert(academicYearsTable).values({
            year: data.year,
            description: data.description,
            isActive: true,
        }).returning();

        // Ensure default class types (and topics) are created
        await ensureClassTypes(newYear.id);

        revalidatePath('/admin/classes');
        return { success: true, data: newYear };
    } catch (error) {
        console.error('Failed to create year:', error);
        return { success: false, error: 'Failed to create year' };
    }
}

export async function updateYear(id: string, data: { year: string; description?: string }) {
    try {
        const [updatedYear] = await db.update(academicYearsTable)
            .set({
                year: data.year,
                description: data.description,
                updatedAt: new Date(),
            })
            .where(eq(academicYearsTable.id, id))
            .returning();

        revalidatePath('/admin/classes');
        return { success: true, data: updatedYear };
    } catch (error) {
        console.error('Failed to update year:', error);
        return { success: false, error: 'Failed to update year' };
    }
}

export async function toggleYearStatus(id: string, newStatus: boolean) {
    try {
        if (newStatus) {
            const [activeCountRes] = await db.select({ value: count() })
                .from(academicYearsTable)
                .where(eq(academicYearsTable.isActive, true));

            if (activeCountRes.value >= 3) {
                return { success: false, error: 'Maximum of 3 active years allowed. Please disable another year first.' };
            }
        }

        const [updatedYear] = await db.update(academicYearsTable)
            .set({ 
                isActive: newStatus,
                updatedAt: new Date(),
            })
            .where(eq(academicYearsTable.id, id))
            .returning();

        revalidatePath('/admin/classes');
        return { success: true, data: updatedYear };
    } catch (error) {
        console.error('Failed to toggle year status:', error);
        return { success: false, error: 'Failed to toggle year status' };
    }
}

export async function getYearById(id: string) {
    try {
        console.log('getYearById called with ID:', id);
        const year = await db.query.academicYearsTable.findFirst({
            where: eq(academicYearsTable.id, id),
            with: {
                classTypes: {
                    orderBy: (t, { asc }) => [asc(t.createdAt)],
                    with: {
                        topics: true
                    }
                }
            }
        });

        if (!year) {
            console.log('Year not found in database for ID:', id);
            return { success: false, error: 'Year not found' };
        }

        // Map to match Prisma's structure for the UI (_count for topics)
        const yearWithCounts = {
            ...year,
            classTypes: year.classTypes.map(ct => ({
                ...ct,
                _count: { topics: ct.topics.length }
            }))
        };

        console.log('Year found:', year.year);

        return { success: true, data: yearWithCounts };
    } catch (error) {
        console.error('Failed to fetch year:', error);
        return { success: false, error: 'Failed to fetch year' };
    }
}

export async function deleteYear(id: string) {
    try {
        const [year] = await db.delete(academicYearsTable)
            .where(eq(academicYearsTable.id, id))
            .returning();

        revalidatePath('/admin/classes');
        return { success: true, data: year };
    } catch (error) {
        console.error('Failed to delete year:', error);
        return { success: false, error: 'Failed to delete year' };
    }
}
