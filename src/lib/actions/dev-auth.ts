'use server';

import { db } from '@/lib/db';
import { 
    otpsTable, 
    teachersTable, 
    studentsTable, 
    academicYearsTable, 
    classTypesTable, 
    topicsTable, 
    resourcesTable, 
    freeResourcesTable, 
    institutesTable, 
    testimonialsTable, 
    hallOfFameTable, 
    notificationsTable, 
    olSubjectsTable, 
    timetablesTable, 
    coursesTable, 
    modernFeaturesTable 
} from '@/lib/db/schemas';
import { eq, and, gte, desc, count } from 'drizzle-orm';
import { sendOTPEmail, sendInvitationEmail, sendNotificationEmail } from '@/lib/email';
import { cookies } from 'next/headers';
import { SignJWT, jwtVerify, JWTPayload } from 'jose';

const JWT_SECRET_KEY = process.env.JWT_SECRET;
if (!JWT_SECRET_KEY) {
    throw new Error('JWT_SECRET environment variable is not defined');
}

const JWT_SECRET = new TextEncoder().encode(JWT_SECRET_KEY);

interface DevSessionPayload extends JWTPayload {
    role: 'developer';
    email: string;
}

const DEV_EMAIL = 'vihangaheshan37@gmail.com';
const DEV_PASSWORD = 'Vheshan37@37';

// Generate 6-digit OTP
function generateOTP(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// Create dev session token
async function createDevToken(payload: DevSessionPayload): Promise<string> {
    return await new SignJWT(payload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('24h')
        .sign(JWT_SECRET);
}

// Verify dev session token
export async function verifyDevToken(token: string): Promise<DevSessionPayload | null> {
    try {
        const { payload } = await jwtVerify(token, JWT_SECRET);
        if (payload.role !== 'developer') return null;
        return payload as DevSessionPayload;
    } catch {
        return null;
    }
}

// Step 1: Validate Password and Send OTP
export async function sendDevOTP(email: string, password: string) {
    try {
        if (email !== DEV_EMAIL || password !== DEV_PASSWORD) {
            return { success: false, error: 'Invalid developer credentials' };
        }

        await db.delete(otpsTable).where(and(
            eq(otpsTable.email, email),
            eq(otpsTable.userType, 'developer'),
            eq(otpsTable.isVerified, false)
        ));

        const otpCode = generateOTP();
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

        await db.insert(otpsTable).values({
            email,
            code: otpCode,
            userType: 'developer',
            expiresAt,
            isVerified: false
        });

        const emailResult = await sendOTPEmail({
            to: email,
            otp: otpCode,
            userName: 'Developer'
        });

        if (!emailResult.success) {
            return { success: false, error: 'Failed to send OTP email' };
        }

        return { success: true, message: 'Developer OTP sent successfully' };
    } catch (error) {
        console.error('Dev Send OTP error:', error);
        return { success: false, error: 'An error occurred during authentication' };
    }
}

// Step 2: Verify OTP and set Developer Session
export async function verifyDevOTP(email: string, otp: string) {
    try {
        if (email !== DEV_EMAIL) return { success: false, error: 'Invalid request' };

        const otpRecord = await db.query.otpsTable.findFirst({
            where: and(
                eq(otpsTable.email, email),
                eq(otpsTable.code, otp),
                eq(otpsTable.userType, 'developer'),
                eq(otpsTable.isVerified, false),
                gte(otpsTable.expiresAt, new Date())
            ),
            orderBy: [desc(otpsTable.createdAt)]
        });

        if (!otpRecord) return { success: false, error: 'Invalid or expired OTP' };

        await db.update(otpsTable)
            .set({ isVerified: true })
            .where(eq(otpsTable.id, otpRecord.id));

        const payload: DevSessionPayload = { role: 'developer', email: DEV_EMAIL };
        const token = await createDevToken(payload);

        const cookieStore = await cookies();
        cookieStore.set('dev_session', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24,
            path: '/'
        });

        return { success: true };
    } catch (error) {
        console.error('Dev Verify OTP error:', error);
        return { success: false, error: 'An error occurred. Please try again.' };
    }
}

// Get current dev session
export async function getDevSession(): Promise<DevSessionPayload | null> {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('dev_session')?.value;
        if (!token) return null;
        return await verifyDevToken(token);
    } catch {
        return null;
    }
}

// Teacher Management Actions
export async function getAllTeachers() {
    const session = await getDevSession();
    if (!session) throw new Error('Unauthorized');

    return await db.query.teachersTable.findMany({
        orderBy: [desc(teachersTable.createdAt)]
    });
}

export async function devCreateTeacher(name: string, email: string) {
    const session = await getDevSession();
    if (!session) throw new Error('Unauthorized');

    try {
        const existing = await db.query.teachersTable.findFirst({ where: eq(teachersTable.email, email) });
        if (existing) return { success: false, error: 'Email already exists' };

        await db.insert(teachersTable).values({ name, email, isActive: true });

        // Send onboarding email
        await sendInvitationEmail({
            to: email,
            userName: name,
            role: 'teacher'
        });

        return { success: true };
    } catch (error) {
        return { success: false, error: 'Database error' };
    }
}

export async function toggleTeacherStatus(id: string, currentStatus: boolean) {
    const session = await getDevSession();
    if (!session) throw new Error('Unauthorized');

    try {
        await db.update(teachersTable)
            .set({ isActive: !currentStatus, updatedAt: new Date() })
            .where(eq(teachersTable.id, id));
        return { success: true };
    } catch (error) {
        return { success: false, error: 'Database error' };
    }
}

// Analytics Actions
export async function getDevAnalytics() {
    const session = await getDevSession();
    if (!session) throw new Error('Unauthorized');

    try {
        const [
            students,
            teachers,
            academicYears,
            classTypes,
            topics,
            resources,
            freeResources,
            institutes,
            testimonials,
            hallOfFame,
            notifications,
            olSubjects,
            timetables,
            courses,
            features
        ] = await Promise.all([
            db.select({ value: count() }).from(studentsTable),
            db.select({ value: count() }).from(teachersTable),
            db.select({ value: count() }).from(academicYearsTable),
            db.select({ value: count() }).from(classTypesTable),
            db.select({ value: count() }).from(topicsTable),
            db.select({ value: count() }).from(resourcesTable),
            db.select({ value: count() }).from(freeResourcesTable),
            db.select({ value: count() }).from(institutesTable),
            db.select({ value: count() }).from(testimonialsTable),
            db.select({ value: count() }).from(hallOfFameTable),
            db.select({ value: count() }).from(notificationsTable),
            db.select({ value: count() }).from(olSubjectsTable),
            db.select({ value: count() }).from(timetablesTable),
            db.select({ value: count() }).from(coursesTable),
            db.select({ value: count() }).from(modernFeaturesTable)
        ]);

        // Get student status breakdown
        const [activeStudents, inactiveStudents] = await Promise.all([
            db.select({ value: count() }).from(studentsTable).where(eq(studentsTable.isActive, true)),
            db.select({ value: count() }).from(studentsTable).where(eq(studentsTable.isActive, false))
        ]);

        return {
            counts: {
                students: students[0].value,
                teachers: teachers[0].value,
                academicYears: academicYears[0].value,
                classTypes: classTypes[0].value,
                topics: topics[0].value,
                resources: resources[0].value,
                freeResources: freeResources[0].value,
                institutes: institutes[0].value,
                testimonials: testimonials[0].value,
                hallOfFame: hallOfFame[0].value,
                notifications: notifications[0].value,
                olSubjects: olSubjects[0].value,
                timetables: timetables[0].value,
                courses: courses[0].value,
                features: features[0].value
            },
            studentsStatus: {
                active: activeStudents[0].value,
                inactive: inactiveStudents[0].value
            }
        };
    } catch (error) {
        console.error('Analytics error:', error);
        throw new Error('Failed to fetch analytics');
    }
}

// Notification Management Actions
export async function getDevNotifications() {
    const session = await getDevSession();
    if (!session) throw new Error('Unauthorized');

    return await db.query.notificationsTable.findMany({
        orderBy: [desc(notificationsTable.createdAt)]
    });
}

export async function devCreateNotification(data: {
    type: string;
    title: string;
    message: string;
    priority: string;
}) {
    const session = await getDevSession();
    if (!session) throw new Error('Unauthorized');

    try {
        await db.insert(notificationsTable).values({
            type: data.type,
            title: data.title,
            message: data.message,
            priority: data.priority,
            isRead: false
        });

        // Broadcast emails to all teachers
        const teachers = await db.query.teachersTable.findMany({
            where: eq(teachersTable.isActive, true),
            columns: { email: true, name: true }
        });

        // Send emails in parallel but settled so one failure doesn't stop others
        await Promise.allSettled(teachers.map((teacher: { email: string; name: string }) =>
            sendNotificationEmail({
                to: teacher.email,
                userName: teacher.name || 'Teacher',
                notification: {
                    title: data.title,
                    message: data.message,
                    type: data.type,
                    priority: data.priority
                }
            })
        ));

        return { success: true };
    } catch (error) {
        console.error('Create notification error:', error);
        return { success: false, error: 'Database error' };
    }
}

export async function devDeleteNotification(id: string) {
    const session = await getDevSession();
    if (!session) throw new Error('Unauthorized');

    try {
        await db.delete(notificationsTable).where(eq(notificationsTable.id, id));
        return { success: true };
    } catch (error) {
        return { success: false, error: 'Database error' };
    }
}

// Logout dev
export async function devLogout() {
    try {
        const cookieStore = await cookies();
        cookieStore.delete('dev_session');
        return { success: true };
    } catch {
        return { success: false };
    }
}
