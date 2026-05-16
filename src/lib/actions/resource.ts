'use server';

import { db } from '@/lib/db';
import { resourcesTable, topicsTable } from '@/lib/db/schemas';
import { eq, isNull, desc } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export async function createResource(data: {
    topicId?: string | null;
    title: string;
    type: "VIDEO" | "PDF" | "PAST_PAPER" | "QUIZ";
    url: string;
    description?: string;
}) {
    try {
        const [resource] = await db.insert(resourcesTable).values({
            title: data.title,
            type: data.type,
            url: data.url,
            description: data.description,
            topicId: data.topicId || null,
        }).returning();

        // Revalidate paths
        if (data.topicId) {
            // Get hierarchy for topic-based resources
            const topic = await db.query.topicsTable.findFirst({
                where: eq(topicsTable.id, data.topicId),
                with: {
                    classType: {
                        columns: { yearId: true, id: true }
                    }
                }
            });

            if (topic) {
                revalidatePath(`/admin/classes/${topic.classType.yearId}/${topic.classType.id}/${data.topicId}`);
            }
        } else {
            // Free resource
            revalidatePath('/admin/resources');
        }

        return { success: true, data: resource };
    } catch (error) {
        console.error('Failed to create resource:', error);
        return { success: false, error: 'Failed to create resource' };
    }
}

export async function updateResource(id: string, data: {
    title: string;
    type: "VIDEO" | "PDF" | "PAST_PAPER" | "QUIZ";
    url: string;
    description?: string;
}) {
    try {
        const [resource] = await db.update(resourcesTable)
            .set({
                title: data.title,
                type: data.type,
                url: data.url,
                description: data.description,
                updatedAt: new Date(),
            })
            .where(eq(resourcesTable.id, id))
            .returning();

        // Get hierarchy for revalidation
        if (resource.topicId) {
            const topic = await db.query.topicsTable.findFirst({
                where: eq(topicsTable.id, resource.topicId),
                with: {
                    classType: {
                        columns: { yearId: true, id: true }
                    }
                }
            });

            if (topic) {
                revalidatePath(`/admin/classes/${topic.classType.yearId}/${topic.classType.id}/${resource.topicId}`);
            }
        }

        return { success: true, data: resource };
    } catch (error) {
        console.error('Failed to update resource:', error);
        return { success: false, error: 'Failed to update resource' };
    }
}

export async function deleteResource(id: string) {
    try {
        const resource = await db.query.resourcesTable.findFirst({
            where: eq(resourcesTable.id, id),
            with: {
                topic: {
                    with: {
                        classType: {
                            columns: { yearId: true, id: true }
                        }
                    }
                }
            }
        });

        if (!resource) {
            return { success: false, error: 'Resource not found' };
        }

        await db.delete(resourcesTable)
            .where(eq(resourcesTable.id, id));

        // Revalidate appropriate path
        if (resource.topicId && resource.topic) {
            revalidatePath(`/admin/classes/${resource.topic.classType.yearId}/${resource.topic.classType.id}/${resource.topicId}`);
        } else {
            revalidatePath('/admin/resources');
        }

        return { success: true };
    } catch (error) {
        console.error('Failed to delete resource:', error);
        return { success: false, error: 'Failed to delete resource' };
    }
}

export async function getFreeResources() {
    try {
        const resources = await db.query.resourcesTable.findMany({
            where: isNull(resourcesTable.topicId),
            orderBy: [desc(resourcesTable.createdAt)]
        });

        return { success: true, data: resources };
    } catch (error) {
        console.error('Failed to fetch free resources:', error);
        return { success: false, error: 'Failed to fetch free resources' };
    }
}

