'use server';

import { db } from '@/lib/db';
import { freeResourcesTable } from '@/lib/db/schemas';
import { eq, and, desc, sql, or } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export async function getFreeResources(level: string = "Advanced Level", olSubjectId?: string) {
    try {
        const whereClauses = [eq(freeResourcesTable.level, level)];
        if (olSubjectId) {
            whereClauses.push(eq(freeResourcesTable.olSubjectId, olSubjectId));
        }

        const resources = await db.query.freeResourcesTable.findMany({
            where: and(...whereClauses),
            orderBy: [desc(freeResourcesTable.createdAt)]
        });

        return { success: true, data: resources };
    } catch (error) {
        console.error('Failed to fetch free resources:', error);
        return { success: false, error: 'Failed to fetch free resources' };
    }
}

export async function createFreeResource(data: {
    title: string;
    type: "VIDEO" | "PDF" | "PAST_PAPER" | "QUIZ";
    url: string;
    description?: string;
    level?: string;
    olSubjectId?: string;
}) {
    try {
        const [resource] = await db.insert(freeResourcesTable).values({
            title: data.title,
            type: data.type,
            url: data.url,
            description: data.description,
            level: data.level || "Advanced Level",
            olSubjectId: data.olSubjectId,
        }).returning();

        revalidatePath('/admin/resources');
        revalidatePath('/admin/ol-resources');
        return { success: true, data: resource };
    } catch (error) {
        console.error('Failed to create free resource:', error);
        return { success: false, error: 'Failed to create free resource' };
    }
}

export async function updateFreeResource(id: string, data: {
    title: string;
    type: "VIDEO" | "PDF" | "PAST_PAPER" | "QUIZ";
    url: string;
    description?: string;
    level?: string;
    olSubjectId?: string;
}) {
    try {
        const [resource] = await db.update(freeResourcesTable)
            .set({
                ...data,
                updatedAt: new Date(),
            })
            .where(eq(freeResourcesTable.id, id))
            .returning();

        revalidatePath('/admin/resources');
        revalidatePath('/admin/ol-resources');
        return { success: true, data: resource };
    } catch (error) {
        console.error('Failed to update free resource:', error);
        return { success: false, error: 'Failed to update free resource' };
    }
}

export async function deleteFreeResource(id: string) {
    try {
        await db.delete(freeResourcesTable)
            .where(eq(freeResourcesTable.id, id));

        revalidatePath('/admin/resources');
        revalidatePath('/admin/ol-resources');
        return { success: true };
    } catch (error) {
        console.error('Failed to delete free resource:', error);
        return { success: false, error: 'Failed to delete free resource' };
    }
}

export async function incrementFreeResourceView(id: string) {
    try {
        await db.update(freeResourcesTable)
            .set({
                views: sql`${freeResourcesTable.views} + 1`
            })
            .where(eq(freeResourcesTable.id, id));
        return { success: true };
    } catch (error) {
        console.error('Failed to increment view:', error);
        return { success: false, error: 'Failed to increment view' };
    }
}

export async function getFeaturedFreeResources() {
    try {
        const featuredVideo = await db.query.freeResourcesTable.findFirst({
            where: eq(freeResourcesTable.type, 'VIDEO'),
            orderBy: [desc(freeResourcesTable.views)],
        });

        const featuredDoc = await db.query.freeResourcesTable.findFirst({
            where: or(eq(freeResourcesTable.type, 'PDF'), eq(freeResourcesTable.type, 'PAST_PAPER')),
            orderBy: [desc(freeResourcesTable.views)],
        });

        const featuredQuiz = await db.query.freeResourcesTable.findFirst({
            where: eq(freeResourcesTable.type, 'QUIZ'),
            orderBy: [desc(freeResourcesTable.views)],
        });

        return {
            success: true,
            data: {
                featuredVideo,
                featuredDoc,
                featuredQuiz
            }
        };
    } catch (error) {
        console.error('Failed to fetch featured resources:', error);
        return { success: false, error: 'Failed to fetch featured resources' };
    }
}
