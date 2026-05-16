'use server';

import { db } from '@/lib/db';
import { 
    studentsTable, 
    classTypesTable, 
    studentClassTypesTable, 
    topicsTable, 
    resourcesTable 
} from '@/lib/db/schemas';
import { eq, and, asc, desc } from 'drizzle-orm';

/**
 * Get all academic years assigned to a student
 */
export async function getStudentYears(studentId: string) {
    try {
        const student = await db.query.studentsTable.findFirst({
            where: eq(studentsTable.id, studentId),
            with: {
                classAssignments: {
                    with: {
                        classType: {
                            with: {
                                year: true,
                            },
                        },
                    },
                },
            },
        });

        if (!student) {
            return { success: false, error: 'Student not found' };
        }

        // Extract unique years from class assignments
        const yearsMap = new Map();
        student.classAssignments.forEach((assignment) => {
            const year = assignment.classType.year;
            if (!yearsMap.has(year.id)) {
                yearsMap.set(year.id, year);
            }
        });

        const years = Array.from(yearsMap.values()).filter(year => year.isActive);

        return { success: true, data: years };
    } catch (error) {
        console.error('Error fetching student years:', error);
        return { success: false, error: 'Failed to fetch academic years' };
    }
}

/**
 * Get all class types for a student in a specific year
 */
export async function getStudentClassTypes(studentId: string, yearId: string) {
    try {
        const classTypes = await db.query.classTypesTable.findMany({
            where: and(
                eq(classTypesTable.yearId, yearId),
                eq(classTypesTable.isActive, true),
            ),
            with: {
                year: true,
                topics: {
                    where: eq(topicsTable.isActive, true),
                },
                studentAssignments: {
                    where: eq(studentClassTypesTable.studentId, studentId),
                }
            },
            orderBy: [asc(classTypesTable.createdAt)],
        });

        // Filter in JS to simulate 'some' in Prisma findMany
        const assignedClassTypes = classTypes.filter(ct => ct.studentAssignments.length > 0)
            .map(ct => ({
                ...ct,
                _count: {
                    topics: ct.topics.length
                }
            }));

        return { success: true, data: assignedClassTypes };
    } catch (error) {
        console.error('Error fetching student class types:', error);
        return { success: false, error: 'Failed to fetch class types' };
    }
}

/**
 * Get all topics for a specific class type (student view - active only)
 */
export async function getStudentTopics(classTypeId: string) {
    try {
        const topics = await db.query.topicsTable.findMany({
            where: and(
                eq(topicsTable.classTypeId, classTypeId),
                eq(topicsTable.isActive, true),
            ),
            with: {
                resources: true,
            },
            orderBy: [asc(topicsTable.order)],
        });

        const topicsWithCount = topics.map(t => ({
            ...t,
            _count: {
                resources: t.resources.length
            }
        }));

        return { success: true, data: topicsWithCount };
    } catch (error) {
        console.error('Error fetching student topics:', error);
        return { success: false, error: 'Failed to fetch topics' };
    }
}

/**
 * Get all resources for a specific topic
 */
export async function getTopicResources(topicId: string) {
    try {
        const resources = await db.query.resourcesTable.findMany({
            where: eq(resourcesTable.topicId, topicId),
            orderBy: [desc(resourcesTable.createdAt)],
        });

        return { success: true, data: resources };
    } catch (error) {
        console.error('Error fetching topic resources:', error);
        return { success: false, error: 'Failed to fetch resources' };
    }
}

/**
 * Get student profile information
 */
export async function getStudentProfile(studentId: string) {
    try {
        const student = await db.query.studentsTable.findFirst({
            where: eq(studentsTable.id, studentId),
            with: {
                classAssignments: {
                    with: {
                        classType: {
                            with: {
                                year: true,
                            },
                        },
                    },
                },
            },
        });

        if (!student) {
            return { success: false, error: 'Student not found' };
        }

        return { success: true, data: student };
    } catch (error) {
        console.error('Error fetching student profile:', error);
        return { success: false, error: 'Failed to fetch profile' };
    }
}

/**
 * Get all resources accessible to a student (across all assigned classes)
 */
export async function getAllStudentResources(studentId: string) {
    try {
        const student = await db.query.studentsTable.findFirst({
            where: eq(studentsTable.id, studentId),
            with: {
                classAssignments: {
                    with: {
                        classType: {
                            with: {
                                topics: {
                                    where: eq(topicsTable.isActive, true),
                                    with: {
                                        resources: true,
                                    },
                                },
                                year: true,
                            },
                        },
                    },
                },
            },
        });

        if (!student) {
            return { success: false, error: 'Student not found' };
        }

        // Flatten all resources from all topics
        const resources: any[] = [];
        student.classAssignments.forEach((assignment) => {
            assignment.classType.topics.forEach((topic) => {
                topic.resources.forEach((resource) => {
                    resources.push({
                        ...resource,
                        topicTitle: topic.title,
                        classTypeName: assignment.classType.name,
                        yearName: assignment.classType.year.year,
                        yearId: assignment.classType.year.id,
                        classTypeId: assignment.classType.id,
                        topicId: topic.id,
                    });
                });
            });
        });

        return { success: true, data: resources };
    } catch (error) {
        console.error('Error fetching all student resources:', error);
        return { success: false, error: 'Failed to fetch resources' };
    }
}

/**
 * Get dashboard statistics for a student
 */
export async function getStudentDashboardStats(studentId: string) {
    try {
        const student = await db.query.studentsTable.findFirst({
            where: eq(studentsTable.id, studentId),
            with: {
                classAssignments: {
                    with: {
                        classType: {
                            with: {
                                year: true,
                                topics: {
                                    where: eq(topicsTable.isActive, true),
                                    with: {
                                        resources: true,
                                    },
                                },
                            },
                        },
                    },
                },
                premiumPurchases: true,
            },
        });

        if (!student) {
            return { success: false, error: 'Student not found' };
        }

        // Calculate statistics
        const uniqueYears = new Set();
        let totalTopics = 0;
        let totalResources = 0;
        let videoCount = 0;
        let pdfCount = 0;
        let quizCount = 0;
        let pastPaperCount = 0;

        student.classAssignments.forEach((assignment) => {
            uniqueYears.add(assignment.classType.year.id);
            totalTopics += assignment.classType.topics.length;

            assignment.classType.topics.forEach((topic) => {
                totalResources += topic.resources.length;
                topic.resources.forEach((resource) => {
                    switch (resource.type) {
                        case 'VIDEO':
                            videoCount++;
                            break;
                        case 'PDF':
                            pdfCount++;
                            break;
                        case 'QUIZ':
                            quizCount++;
                            break;
                        case 'PAST_PAPER':
                            pastPaperCount++;
                            break;
                    }
                });
            });
        });

        const stats = {
            assignedYears: uniqueYears.size,
            assignedClasses: student.classAssignments.length,
            totalTopics,
            totalResources,
            totalPremiumCourses: (student as any).premiumPurchases?.length || 0,
            resourcesByType: {
                videos: videoCount,
                pdfs: pdfCount,
                quizzes: quizCount,
                pastPapers: pastPaperCount,
            },
        };

        return { success: true, data: stats };
    } catch (error) {
        console.error('Error fetching student dashboard stats:', error);
        return { success: false, error: 'Failed to fetch dashboard statistics' };
    }
}
