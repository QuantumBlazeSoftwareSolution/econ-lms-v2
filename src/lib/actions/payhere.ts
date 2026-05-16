"use server";

import crypto from "crypto";
import { db } from "@/lib/db";
import { invoicesTable } from "@/lib/db/schemas";
import { useStore } from "@/lib/store"; // Wait, can't use store in server action easily if it's client side store

export async function generatePayhereData(course: any, studentId: string, studentEmail: string, studentName: string, studentPhone: string) {
  try {
    const merchantId = process.env.PAYHERE_MERCHANT_ID?.trim();
    const merchantSecret = process.env.PAYHERE_MERCHANT_SECRET?.trim();
    
    if (!merchantId || !merchantSecret) {
        throw new Error("PayHere credentials not configured");
    }

    const orderId = `INV-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const amount = course.price;
    const currency = "LKR";

    // Generate Hash
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const hashedSecret = crypto.createHash("md5").update(merchantSecret).digest("hex").toUpperCase();
    const amountFormatted = Number(amount).toFixed(2);
    const hashString = merchantId + orderId + amountFormatted + currency + hashedSecret;
    const hash = crypto.createHash("md5").update(hashString).digest("hex").toUpperCase();

    // Create pending invoice in DB
    const [invoice] = await db.insert(invoicesTable).values({
        studentId: studentId,
        itemId: course.id,
        itemType: 'premium_course',
        amount: amount,
        currency: currency,
        status: 'PENDING',
        payhereOrderId: orderId,
    } as any).returning();

    return {
      success: true,
      data: {
        sandbox: true, // Set to false for production
        merchant_id: merchantId,
        return_url: `${appUrl}/premium-courses?payment=success`,
        cancel_url: `${appUrl}/premium-courses?payment=cancel`,
        notify_url: `${appUrl}/api/payments/payhere-notify`,
        order_id: orderId,
        items: course.title,
        amount: amountFormatted,
        currency: currency,
        hash: hash,
        first_name: studentName.split(' ')[0] || "Student",
        last_name: studentName.split(' ').slice(1).join(' ') || "User",
        email: studentEmail,
        phone: studentPhone,
        address: "N/A",
        city: "N/A",
        country: "Sri Lanka",
      }
    };
  } catch (error) {
    console.error("Error generating PayHere data:", error);
    return { success: false, error: "Failed to initiate payment" };
  }
}
