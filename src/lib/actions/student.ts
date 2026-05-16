'use server';

import { db } from '@/lib/db';
import { studentsTable, studentClassTypesTable, classTypesTable } from '@/lib/db/schemas';
import { eq, and, or, ilike, desc, inArray } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export async function getStudents(filters?: {
    search?: string;
    classTypeId?: string;
    yearId?: string;
    isActive?: boolean;
}) {
    try {
        const whereClauses = [];

        if (filters?.isActive !== undefined) {
            whereClauses.push(eq(studentsTable.isActive, filters.isActive));
        }

        if (filters?.search) {
            whereClauses.push(or(
                ilike(studentsTable.name, `%${filters.search}%`),
                ilike(studentsTable.email, `%${filters.search}%`),
                ilike(studentsTable.school, `%${filters.search}%`)
            ));
        }

        const students = await db.query.studentsTable.findMany({
            where: whereClauses.length > 0 ? and(...whereClauses) : undefined,
            with: {
                classAssignments: {
                    with: {
                        classType: {
                            with: {
                                year: true
                            }
                        }
                    }
                }
            },
            orderBy: [desc(studentsTable.createdAt)]
        });

        // Filter by classTypeId and yearId in JS (or could be done in query with joins)
        let filteredStudents = students;
        
        if (filters?.classTypeId) {
            filteredStudents = filteredStudents.filter(s => 
                s.classAssignments.some(a => a.classTypeId === filters.classTypeId)
            );
        }

        if (filters?.yearId) {
            filteredStudents = filteredStudents.filter(s =>
                s.classAssignments.some(a => a.classType.yearId === filters.yearId)
            );
        }

        return { success: true, data: filteredStudents };
    } catch (error) {
        console.error('Failed to fetch students:', error);
        return { success: false, error: 'Failed to fetch students' };
    }
}

export async function getStudentById(id: string) {
    try {
        const student = await db.query.studentsTable.findFirst({
            where: eq(studentsTable.id, id),
            with: {
                classAssignments: {
                    with: {
                        classType: {
                            with: {
                                year: true
                            }
                        }
                    }
                }
            }
        });

        if (!student) {
            return { success: false, error: 'Student not found' };
        }

        return { success: true, data: student };
    } catch (error) {
        console.error('Failed to fetch student:', error);
        return { success: false, error: 'Failed to fetch student' };
    }
}

export async function createStudent(data: {
    name: string;
    school: string;
    dateOfBirth: string;
    email: string;
    classTypeIds: string[];
}) {
    try {
        // Check if email already exists
        const existing = await db.query.studentsTable.findFirst({
            where: eq(studentsTable.email, data.email)
        });

        if (existing) {
            return { success: false, error: 'Email already exists' };
        }

        // Create student in a transaction
        const result = await db.transaction(async (tx) => {
            const [student] = await tx.insert(studentsTable).values({
                name: data.name,
                school: data.school,
                dateOfBirth: new Date(data.dateOfBirth),
                email: data.email,
            }).returning();

            if (data.classTypeIds.length > 0) {
                await tx.insert(studentClassTypesTable).values(
                    data.classTypeIds.map(classTypeId => ({
                        studentId: student.id,
                        classTypeId
                    }))
                );
            }

            return tx.query.studentsTable.findFirst({
                where: eq(studentsTable.id, student.id),
                with: {
                    classAssignments: {
                        with: {
                            classType: {
                                with: {
                                    year: true
                                }
                            }
                        }
                    }
                }
            });
        });

        if (!result) return { success: false, error: 'Failed to create student' };

        // Send invitation email
        const { sendInvitationEmail } = await import('@/lib/email');
        await sendInvitationEmail({
            to: result.email,
            userName: result.name,
            role: 'student'
        });

        revalidatePath('/admin/students');
        return { success: true, data: result };
    } catch (error) {
        console.error('Failed to create student:', error);
        return { success: false, error: 'Failed to create student' };
    }
}

export async function updateStudent(id: string, data: {
    name?: string;
    school?: string;
    dateOfBirth?: string;
    email?: string;
    isActive?: boolean;
}) {
    try {
        const [student] = await db.update(studentsTable)
            .set({
                ...data,
                dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
                updatedAt: new Date(),
            })
            .where(eq(studentsTable.id, id))
            .returning();

        const result = await db.query.studentsTable.findFirst({
            where: eq(studentsTable.id, student.id),
            with: {
                classAssignments: {
                    with: {
                        classType: {
                            with: {
                                year: true
                            }
                        }
                    }
                }
            }
        });

        revalidatePath('/admin/students');
        return { success: true, data: result };
    } catch (error) {
        console.error('Failed to update student:', error);
        return { success: false, error: 'Failed to update student' };
    }
}

export async function deleteStudent(id: string) {
    try {
        await db.delete(studentsTable)
            .where(eq(studentsTable.id, id));

        revalidatePath('/admin/students');
        return { success: true };
    } catch (error) {
        console.error('Failed to delete student:', error);
        return { success: false, error: 'Failed to delete student' };
    }
}

export async function assignClassTypes(studentId: string, classTypeIds: string[]) {
    try {
        // Get existing assignments
        const existing = await db.query.studentClassTypesTable.findMany({
            where: eq(studentClassTypesTable.studentId, studentId),
            columns: { classTypeId: true }
        });

        const existingIds = existing.map(a => a.classTypeId);

        // Find new assignments to create
        const toCreate = classTypeIds.filter(id => !existingIds.includes(id));

        // Create new assignments
        if (toCreate.length > 0) {
            await db.insert(studentClassTypesTable).values(
                toCreate.map(classTypeId => ({
                    studentId,
                    classTypeId
                }))
            );
        }

        revalidatePath('/admin/students');
        return { success: true };
    } catch (error) {
        console.error('Failed to assign class types:', error);
        return { success: false, error: 'Failed to assign class types' };
    }
}

export async function removeClassType(studentId: string, classTypeId: string) {
    try {
        await db.delete(studentClassTypesTable)
            .where(and(
                eq(studentClassTypesTable.studentId, studentId),
                eq(studentClassTypesTable.classTypeId, classTypeId)
            ));

        revalidatePath('/admin/students');
        return { success: true };
    } catch (error) {
        console.error('Failed to remove class type:', error);
        return { success: false, error: 'Failed to remove class type' };
    }
}


