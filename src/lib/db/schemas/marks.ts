import {
  index,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';
import { studentIndexTable } from './student_index';
import { examsTable } from './exam';

export const marksTable = pgTable('marks', {
  id: serial('id').primaryKey(),
  indexId: integer('index_id')
    .notNull()
    .references(() => studentIndexTable.id, { onDelete: 'cascade' }),
  examId: integer('exam_id')
    .notNull()
    .references(() => examsTable.id, { onDelete: 'cascade' }),
  marks: text('marks').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (t) => [
  index('marks_created_at_idx').on(t.createdAt),
]);

export type Mark = typeof marksTable.$inferSelect;
export type InsertMark = typeof marksTable.$inferInsert;

import { relations } from 'drizzle-orm';

export const marksRelations = relations(marksTable, ({ one }) => ({
  studentIndex: one(studentIndexTable, {
    fields: [marksTable.indexId],
    references: [studentIndexTable.id],
  }),
  exam: one(examsTable, {
    fields: [marksTable.examId],
    references: [examsTable.id],
  }),
}));
