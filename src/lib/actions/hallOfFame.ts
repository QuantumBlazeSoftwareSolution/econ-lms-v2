'use server';

import { db } from '@/lib/db';
import { hallOfFameTable } from '@/lib/db/schemas';
import { eq, desc, asc } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export async function getHallOfFame() {
    try {
        const alumni = await db.query.hallOfFameTable.findMany({
            orderBy: [
                desc(hallOfFameTable.academicYear),
                asc(hallOfFameTable.islandRank)
            ]
        });

        return { success: true, data: alumni };
    } catch (error) {
        console.error('Failed to fetch hall of fame:', error);
        return { success: false, error: 'Failed to fetch hall of fame' };
    }
}

export async function createAlumni(data: {
    name: string;
    district: string;
    academicYear: string;
    islandRank?: number;
    districtRank?: number;
    imageUrl?: string;
}) {
    try {
        const [alumni] = await db.insert(hallOfFameTable).values({
            name: data.name,
            district: data.district,
            academicYear: data.academicYear,
            islandRank: data.islandRank || null,
            districtRank: data.districtRank || null,
            imageUrl: data.imageUrl || null,
        }).returning();

        revalidatePath('/admin/hall-of-fame');
        return { success: true, data: alumni };
    } catch (error) {
        console.error('Failed to create alumni:', error);
        return { success: false, error: 'Failed to create alumni' };
    }
}

export async function updateAlumni(id: string, data: {
    name?: string;
    district?: string;
    academicYear?: string;
    islandRank?: number | null;
    districtRank?: number | null;
    imageUrl?: string | null;
}) {
    try {
        const [alumni] = await db.update(hallOfFameTable)
            .set({
                ...data,
                updatedAt: new Date(),
            })
            .where(eq(hallOfFameTable.id, id))
            .returning();

        revalidatePath('/admin/hall-of-fame');
        return { success: true, data: alumni };
    } catch (error) {
        console.error('Failed to update alumni:', error);
        return { success: false, error: 'Failed to update alumni' };
    }
}

export async function deleteAlumni(id: string) {
    try {
        await db.delete(hallOfFameTable)
            .where(eq(hallOfFameTable.id, id));

        revalidatePath('/admin/hall-of-fame');
        return { success: true };
    } catch (error) {
        console.error('Failed to delete alumni:', error);
        return { success: false, error: 'Failed to delete alumni' };
    }
}
