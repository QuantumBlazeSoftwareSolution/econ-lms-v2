import {
  boolean,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

export const studentsTable = pgTable('students', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  school: text('school').notNull(),
  dateOfBirth: timestamp('date_of_birth').notNull(),
  email: text('email').notNull().unique(),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type Student = typeof studentsTable.$inferSelect;
export type InsertStudent = typeof studentsTable.$inferInsert;

import { relations } from 'drizzle-orm';
import { studentClassTypesTable } from './student_class_type';
import { premiumPurchasesTable } from './premium_purchase';
import { invoicesTable } from './invoice';

export const studentsRelations = relations(studentsTable, ({ many }) => ({
  classAssignments: many(studentClassTypesTable),
  premiumPurchases: many(premiumPurchasesTable),
  invoices: many(invoicesTable),
}));
