"use server";

import { db } from "@/lib/db";
import { notificationsTable } from "@/lib/db/schemas";
import { eq, and, desc, count } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export type NotificationPriority = "low" | "normal" | "high" | "urgent";
export type NotificationType = "payment" | "company" | "system" | "student";

export async function getNotifications(filter?: { type?: string; isRead?: boolean }) {
    try {
        const whereClauses = [];
        if (filter?.type) whereClauses.push(eq(notificationsTable.type, filter.type));
        if (filter?.isRead !== undefined) whereClauses.push(eq(notificationsTable.isRead, filter.isRead));

        const notifications = await db.query.notificationsTable.findMany({
            where: whereClauses.length > 0 ? and(...whereClauses) : undefined,
            orderBy: [desc(notificationsTable.createdAt)],
        });
        return { success: true, data: notifications };
    } catch (error) {
        console.error("Error fetching notifications:", error);
        return { success: false, error: "Failed to fetch notifications" };
    }
}

export async function getNotificationTypes() {
    try {
        const res = await db.selectDistinct({ type: notificationsTable.type })
            .from(notificationsTable);
        return { success: true, data: res.map(t => t.type) };
    } catch (error) {
        console.error("Error fetching notification types:", error);
        return { success: false, error: "Failed to fetch types" };
    }
}

export async function getUnreadCount() {
    try {
        const [res] = await db.select({ value: count() })
            .from(notificationsTable)
            .where(eq(notificationsTable.isRead, false));
        return { success: true, count: res.value };
    } catch (error) {
        console.error("Error fetching unread count:", error);
        return { success: false, error: "Failed to fetch unread count" };
    }
}

export async function markAsRead(id: string) {
    try {
        await db.update(notificationsTable)
            .set({ isRead: true, updatedAt: new Date() })
            .where(eq(notificationsTable.id, id));
        revalidatePath("/admin/notifications");
        return { success: true };
    } catch (error) {
        console.error("Error marking notification as read:", error);
        return { success: false, error: "Failed to mark as read" };
    }
}

export async function markAsUnread(id: string) {
    try {
        await db.update(notificationsTable)
            .set({ isRead: false, updatedAt: new Date() })
            .where(eq(notificationsTable.id, id));
        revalidatePath("/admin/notifications");
        return { success: true };
    } catch (error) {
        console.error("Error marking notification as unread:", error);
        return { success: false, error: "Failed to mark as unread" };
    }
}

export async function markAllAsRead() {
    try {
        await db.update(notificationsTable)
            .set({ isRead: true, updatedAt: new Date() })
            .where(eq(notificationsTable.isRead, false));
        revalidatePath("/admin/notifications");
        return { success: true };
    } catch (error) {
        console.error("Error marking all as read:", error);
        return { success: false, error: "Failed to mark all as read" };
    }
}

export async function createNotification(data: {
    type: NotificationType;
    title: string;
    message: string;
    priority?: NotificationPriority;
    userId?: string;
    metadata?: any;
}) {
    try {
        const [notification] = await db.insert(notificationsTable).values({
            type: data.type,
            title: data.title,
            message: data.message,
            priority: data.priority || "normal",
            userId: data.userId,
            metadata: data.metadata,
            isRead: false,
        }).returning();

        revalidatePath("/admin/notifications");
        return { success: true, data: notification };
    } catch (error) {
        console.error("Error creating notification:", error);
        return { success: false, error: "Failed to create notification" };
    }
}

export async function deleteNotification(id: string) {
    try {
        await db.delete(notificationsTable)
            .where(eq(notificationsTable.id, id));
        revalidatePath("/admin/notifications");
        return { success: true };
    } catch (error) {
        console.error("Error deleting notification:", error);
        return { success: false, error: "Failed to delete notification" };
    }
}
