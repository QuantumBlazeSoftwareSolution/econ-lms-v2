import {
  pgTable,
  text,
  timestamp,
  uuid,
  integer,
  pgEnum,
} from 'drizzle-orm/pg-core';
import { studentsTable } from './student';
import { invoiceStatusEnum } from './enums';

export const invoicesTable = pgTable('invoices', {
  id: uuid('id').defaultRandom().primaryKey(),
  studentId: uuid('student_id')
    .notNull()
    .references(() => studentsTable.id, { onDelete: 'cascade' }),
  itemId: uuid('item_id').notNull(), // Can be courseId or topicId
  itemType: text('item_type').notNull().default('premium_course'),
  amount: integer('amount').notNull(),
  currency: text('currency').notNull().default('LKR'),
  status: invoiceStatusEnum('status').notNull().default('PENDING'),
  payhereOrderId: text('payhere_order_id'),
  payherePaymentId: text('payhere_payment_id'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type Invoice = typeof invoicesTable.$inferSelect;
export type InsertInvoice = typeof invoicesTable.$inferInsert;
