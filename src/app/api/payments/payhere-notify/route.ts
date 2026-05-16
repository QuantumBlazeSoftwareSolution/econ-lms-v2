import { db } from "@/lib/db";
import { invoicesTable, premiumPurchasesTable } from "@/lib/db/schemas";
import { eq, and } from "drizzle-orm";
import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const data = Object.fromEntries(formData.entries()) as any;

    const merchantId = data.merchant_id;
    const orderId = data.order_id;
    const payhereAmount = data.payhere_amount;
    const payhereCurrency = data.payhere_currency;
    const statusCode = data.status_code;
    const md5sig = data.md5sig;

    const merchantSecret = process.env.PAYHERE_MERCHANT_SECRET;
    if (!merchantSecret) throw new Error("Merchant Secret not configured");

    // Verify Signature
    const hashedSecret = crypto.createHash("md5").update(merchantSecret).digest("hex").toUpperCase();
    const hashString = merchantId + orderId + payhereAmount + payhereCurrency + statusCode + hashedSecret;
    const expectedSig = crypto.createHash("md5").update(hashString).digest("hex").toUpperCase();

    if (md5sig !== expectedSig) {
      console.error("Invalid PayHere signature");
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    // Process payment success (Status 2)
    if (statusCode === "2") {
      // 1. Update Invoice
      const [invoice] = await db.update(invoicesTable)
        .set({ 
            status: 'PAID',
            payherePaymentId: data.payment_id,
            updatedAt: new Date()
        })
        .where(eq(invoicesTable.payhereOrderId, orderId))
        .returning();

      if (invoice) {
        // 2. Grant Access (Create Premium Purchase)
        // Check if already exists to avoid duplicates
        const existing = await db.query.premiumPurchasesTable.findFirst({
            where: and(
                eq(premiumPurchasesTable.studentId, invoice.studentId),
                eq(premiumPurchasesTable.courseId, invoice.itemId)
            )
        });

        if (!existing) {
            await db.insert(premiumPurchasesTable).values({
                studentId: invoice.studentId,
                courseId: invoice.itemId,
                // expiryDate: calculateExpiry() // Optional
            } as any);
        }
      }
    } else if (statusCode === "-2" || statusCode === "-3") {
        // Payment Failed or Cancelled
        await db.update(invoicesTable)
            .set({ status: 'FAILED', updatedAt: new Date() })
            .where(eq(invoicesTable.payhereOrderId, orderId));
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PayHere Notify Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
