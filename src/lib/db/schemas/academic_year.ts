import {
  boolean,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

export const academicYearsTable = pgTable('academic_years', {
  id: uuid('id').defaultRandom().primaryKey(),
  year: text('year').notNull(),
  description: text('description'),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type AcademicYear = typeof academicYearsTable.$inferSelect;
export type InsertAcademicYear = typeof academicYearsTable.$inferInsert;

import { relations } from 'drizzle-orm';
import { classTypesTable } from './class_type';

export const academicYearsRelations = relations(academicYearsTable, ({ many }) => ({
  classTypes: many(classTypesTable),
}));
