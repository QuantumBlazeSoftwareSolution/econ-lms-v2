'use server';

import { db } from '@/lib/db';
import { classTypesTable, topicsTable } from '@/lib/db/schemas';
import { eq, and, asc } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export async function getClassTypes(yearId: string) {
    try {
        const classTypes = await db.query.classTypesTable.findMany({
            where: eq(classTypesTable.yearId, yearId),
            orderBy: [asc(classTypesTable.createdAt)],
            with: {
                topics: true
            }
        });

        // Map to match Prisma's structure for the UI
        const classTypesWithCount = classTypes.map(ct => ({
            ...ct,
            _count: { topics: ct.topics.length }
        }));

        return { success: true, data: classTypesWithCount };
    } catch (error) {
        console.error('Failed to fetch class types:', error);
        return { success: false, error: 'Failed to fetch class types' };
    }
}

export async function createClassType(yearId: string, name: string) {
    try {
        // Check if this class type already exists for this year
        const existing = await db.query.classTypesTable.findFirst({
            where: and(
                eq(classTypesTable.yearId, yearId),
                eq(classTypesTable.name, name)
            )
        });

        if (existing) {
            return { success: false, error: 'This class type already exists for this year' };
        }

        const [newClassType] = await db.insert(classTypesTable).values({
            name,
            yearId,
            isActive: true,
        }).returning();

        revalidatePath(`/admin/classes/${yearId}`);
        return { success: true, data: newClassType };
    } catch (error) {
        console.error('Failed to create class type:', error);
        return { success: false, error: 'Failed to create class type' };
    }
}

export async function toggleClassTypeStatus(id: string, newStatus: boolean) {
    try {
        const [updatedClassType] = await db.update(classTypesTable)
            .set({ 
                isActive: newStatus,
                updatedAt: new Date(),
            })
            .where(eq(classTypesTable.id, id))
            .returning();

        revalidatePath(`/admin/classes/${updatedClassType.yearId}`);
        return { success: true, data: updatedClassType };
    } catch (error) {
        console.error('Failed to toggle class type status:', error);
        return { success: false, error: 'Failed to toggle class type status' };
    }
}

export async function getClassTypeById(id: string) {
    try {
        const classType = await db.query.classTypesTable.findFirst({
            where: eq(classTypesTable.id, id),
            with: {
                year: true,
                topics: {
                    orderBy: (t, { asc }) => [asc(t.order)],
                    with: {
                        resources: true
                    }
                }
            }
        });

        if (!classType) {
            return { success: false, error: 'Class type not found' };
        }

        // Map to match Prisma's structure for the UI
        const classTypeWithCount = {
            ...classType,
            topics: classType.topics.map(topic => ({
                ...topic,
                _count: { resources: topic.resources.length }
            }))
        };

        return { success: true, data: classTypeWithCount };
    } catch (error) {
        console.error('Failed to fetch class type:', error);
        return { success: false, error: 'Failed to fetch class type' };
    }
}

// Default Theory Topics
const THEORY_TOPICS = [
    "Introduction to Economics",
    "Demand",
    "Supply",
    "Elasticity of Demand",
    "Elasticity of Supply",
    "Market and Market Equilibrium",
    "Government Intervention in the Market",
    "Theory of Production",
    "Theory of Costs",
    "Market Structures",
    "Perfect Competition",
    "Factor Markets",
    "Basic Macroeconomic Concepts",
    "Money",
    "Banking and Financial System",
    "Price Level and Inflation",
    "Public Finance",
    "Fiscal Policy",
    "International Trade",
    "Foreign Finance",
    "Economic Growth",
    "Economic Development",
    "Structure of the Sri Lankan Economy",
    "Economic Policies of Sri Lanka",
    "Contemporary Economic Issues in Sri Lanka"
];

// Ensure default class types exist for a year
export async function ensureClassTypes(yearId: string) {
    try {
        const defaultTypes = ['Theory', 'Revision', 'Paper Class'];

        for (const name of defaultTypes) {
            const existing = await db.query.classTypesTable.findFirst({
                where: and(
                    eq(classTypesTable.yearId, yearId),
                    eq(classTypesTable.name, name)
                )
            });

            if (!existing) {
                const [newClassType] = await db.insert(classTypesTable).values({
                    name,
                    yearId,
                    isActive: false, // Create as inactive by default
                }).returning();

                // If creating Theory class, populate default topics
                if (name === 'Theory') {
                    console.log('Populating default topics for Theory class...');
                    for (let i = 0; i < THEORY_TOPICS.length; i++) {
                        await db.insert(topicsTable).values({
                            title: THEORY_TOPICS[i],
                            classTypeId: newClassType.id,
                            order: i,
                            isActive: true
                        });
                    }
                }
            }
        }

        return { success: true };
    } catch (error) {
        console.error('Failed to ensure class types:', error);
        return { success: false, error: 'Failed to ensure class types' };
    }
}

export async function deleteClassType(id: string) {
    try {
        const [classType] = await db.delete(classTypesTable)
            .where(eq(classTypesTable.id, id))
            .returning();

        revalidatePath(`/admin/classes/${classType.yearId}`);
        return { success: true, data: classType };
    } catch (error) {
        console.error('Failed to delete class type:', error);
        return { success: false, error: 'Failed to delete class type' };
    }
}
