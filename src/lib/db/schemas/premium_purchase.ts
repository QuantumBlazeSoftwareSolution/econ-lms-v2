import {
  pgTable,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';
import { studentsTable } from './student';
import { premiumCoursesTable } from './premium_course';

import { relations } from 'drizzle-orm';

export const premiumPurchasesTable = pgTable('premium_purchases', {
  id: uuid('id').defaultRandom().primaryKey(),
  studentId: uuid('student_id')
    .notNull()
    .references(() => studentsTable.id, { onDelete: 'cascade' }),
  courseId: uuid('course_id')
    .notNull()
    .references(() => premiumCoursesTable.id, { onDelete: 'cascade' }),
  expiryDate: timestamp('expiry_date'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const premiumPurchasesRelations = relations(premiumPurchasesTable, ({ one }) => ({
  student: one(studentsTable, {
    fields: [premiumPurchasesTable.studentId],
    references: [studentsTable.id],
  }),
  course: one(premiumCoursesTable, {
    fields: [premiumPurchasesTable.courseId],
    references: [premiumCoursesTable.id],
  }),
}));

export type PremiumPurchase = typeof premiumPurchasesTable.$inferSelect;
export type InsertPremiumPurchase = typeof premiumPurchasesTable.$inferInsert;
