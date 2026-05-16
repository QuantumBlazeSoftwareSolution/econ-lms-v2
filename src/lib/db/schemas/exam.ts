import {
  index,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const examsTable = pgTable('exams', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  examDate: timestamp('exam_date').notNull(),
  desc: text('desc').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (t) => [
  index('exam_created_at_idx').on(t.createdAt),
]);

export type Exam = typeof examsTable.$inferSelect;
export type InsertExam = typeof examsTable.$inferInsert;

import { relations } from 'drizzle-orm';
import { marksTable } from './marks';

export const examsRelations = relations(examsTable, ({ many }) => ({
  marks: many(marksTable),
}));
