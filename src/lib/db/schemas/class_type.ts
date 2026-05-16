import {
  boolean,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';
import { academicYearsTable } from './academic_year';

export const classTypesTable = pgTable('class_types', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  yearId: uuid('year_id')
    .notNull()
    .references(() => academicYearsTable.id, { onDelete: 'cascade' }),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type ClassType = typeof classTypesTable.$inferSelect;
export type InsertClassType = typeof classTypesTable.$inferInsert;

import { relations } from 'drizzle-orm';
import { topicsTable } from './topic';
import { studentClassTypesTable } from './student_class_type';

export const classTypesRelations = relations(classTypesTable, ({ one, many }) => ({
  year: one(academicYearsTable, {
    fields: [classTypesTable.yearId],
    references: [academicYearsTable.id],
  }),
  topics: many(topicsTable),
  studentAssignments: many(studentClassTypesTable),
}));
