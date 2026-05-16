import {
  index,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const studentIndexTable = pgTable('student_index', {
  id: serial('id').primaryKey(),
  indexNo: text('index_no').notNull(),
  studentName: text('student_name').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (t) => [
  index('student_index_created_at_idx').on(t.createdAt),
]);

export type StudentIndex = typeof studentIndexTable.$inferSelect;
export type InsertStudentIndex = typeof studentIndexTable.$inferInsert;

import { relations } from 'drizzle-orm';
import { marksTable } from './marks';

export const studentIndexRelations = relations(studentIndexTable, ({ many }) => ({
  marks: many(marksTable),
}));
