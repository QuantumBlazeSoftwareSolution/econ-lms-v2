'use server';

import { db } from '@/lib/db';
import { topicsTable, classTypesTable } from '@/lib/db/schemas';
import { eq, desc, asc } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export async function getTopics(classTypeId: string) {
    try {
        const topics = await db.query.topicsTable.findMany({
            where: eq(topicsTable.classTypeId, classTypeId),
            orderBy: [asc(topicsTable.order)],
            with: {
                resources: true
            }
        });
        
        // Map to match Prisma's structure for the UI
        const topicsWithCount = topics.map(topic => ({
            ...topic,
            _count: { resources: topic.resources.length }
        }));

        return { success: true, data: topicsWithCount };
    } catch (error) {
        console.error('Failed to fetch topics:', error);
        return { success: false, error: 'Failed to fetch topics' };
    }
}

export async function createTopic(data: {
    classTypeId: string;
    title: string;
    description?: string;
    isActive?: boolean;
}) {
    try {
        // Get highest order to append to end
        const lastTopic = await db.query.topicsTable.findFirst({
            where: eq(topicsTable.classTypeId, data.classTypeId),
            orderBy: [desc(topicsTable.order)]
        });

        const newOrder = lastTopic ? lastTopic.order + 1 : 0;

        const [topic] = await db.insert(topicsTable).values({
            title: data.title,
            description: data.description,
            classTypeId: data.classTypeId,
            order: newOrder,
            isActive: data.isActive ?? true
        }).returning();

        // Get yearId for revalidation path construction
        const classType = await db.query.classTypesTable.findFirst({
            where: eq(classTypesTable.id, data.classTypeId),
            columns: { yearId: true }
        });

        if (classType) {
            revalidatePath(`/admin/classes/${classType.yearId}/${data.classTypeId}`);
        }

        return { success: true, data: topic };
    } catch (error) {
        console.error('Failed to create topic:', error);
        return { success: false, error: 'Failed to create topic' };
    }
}

export async function updateTopic(id: string, data: {
    title: string;
    description?: string;
    isActive?: boolean;
}) {
    try {
        const [topic] = await db.update(topicsTable)
            .set({
                title: data.title,
                description: data.description,
                isActive: data.isActive,
                updatedAt: new Date(),
            })
            .where(eq(topicsTable.id, id))
            .returning();

        // Get hierarchy for revalidation
        const classType = await db.query.classTypesTable.findFirst({
            where: eq(classTypesTable.id, topic.classTypeId),
            columns: { yearId: true }
        });

        if (classType) {
            revalidatePath(`/admin/classes/${classType.yearId}/${topic.classTypeId}`);
        }

        return { success: true, data: topic };
    } catch (error) {
        console.error('Failed to update topic:', error);
        return { success: false, error: 'Failed to update topic' };
    }
}

export async function deleteTopic(id: string) {
    try {
        const topic = await db.query.topicsTable.findFirst({
            where: eq(topicsTable.id, id),
            columns: { classTypeId: true }
        });

        if (!topic) {
            return { success: false, error: 'Topic not found' };
        }

        await db.delete(topicsTable)
            .where(eq(topicsTable.id, id));

        const classType = await db.query.classTypesTable.findFirst({
            where: eq(classTypesTable.id, topic.classTypeId),
            columns: { yearId: true }
        });

        if (classType) {
            revalidatePath(`/admin/classes/${classType.yearId}/${topic.classTypeId}`);
        }

        return { success: true };
    } catch (error) {
        console.error('Failed to delete topic:', error);
        return { success: false, error: 'Failed to delete topic' };
    }
}

export async function getTopicById(id: string) {
    try {
        const topic = await db.query.topicsTable.findFirst({
            where: eq(topicsTable.id, id),
            with: {
                classType: {
                    with: {
                        year: true
                    }
                },
                resources: {
                    orderBy: (t, { desc }) => [desc(t.createdAt)]
                }
            }
        });

        if (!topic) {
            return { success: false, error: 'Topic not found' };
        }

        return { success: true, data: topic };
    } catch (error) {
        console.error('Failed to fetch topic:', error);
        return { success: false, error: 'Failed to fetch topic' };
    }
}
