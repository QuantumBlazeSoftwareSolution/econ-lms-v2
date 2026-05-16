'use server';

import { db } from '@/lib/db';
import { olSubjectsTable } from '@/lib/db/schemas';
import { eq, asc } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export async function getOLSubjects() {
    try {
        const subjects = await db.query.olSubjectsTable.findMany({
            where: eq(olSubjectsTable.isActive, true),
            orderBy: [asc(olSubjectsTable.name)],
            with: {
                resources: true
            }
        });

        // Map to include count
        const subjectsWithCount = subjects.map(s => ({
            ...s,
            _count: { resources: s.resources.length }
        }));

        return { success: true, data: subjectsWithCount };
    } catch (error) {
        console.error('Failed to fetch O/L subjects:', error);
        return { success: false, error: 'Failed to fetch O/L subjects' };
    }
}

export async function createOLSubject(name: string) {
    try {
        const [subject] = await db.insert(olSubjectsTable).values({
            name,
            isActive: true
        }).returning();

        revalidatePath('/admin/ol-resources');
        return { success: true, data: subject };
    } catch (error) {
        console.error('Failed to create O/L subject:', error);
        return { success: false, error: 'Failed to create O/L subject' };
    }
}

export async function deleteOLSubject(id: string) {
    try {
        await db.delete(olSubjectsTable)
            .where(eq(olSubjectsTable.id, id));

        revalidatePath('/admin/ol-resources');
        return { success: true };
    } catch (error) {
        console.error('Failed to delete O/L subject:', error);
        return { success: false, error: 'Failed to delete O/L subject' };
    }
}
