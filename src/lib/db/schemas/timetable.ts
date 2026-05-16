import {
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';
import { institutesTable } from './institute';

export const timetablesTable = pgTable('timetables', {
  id: uuid('id').defaultRandom().primaryKey(),
  instituteId: uuid('institute_id')
    .notNull()
    .references(() => institutesTable.id, { onDelete: 'cascade' }),
  day: text('day').notNull(),
  startTime: text('start_time').notNull(),
  endTime: text('end_time').notNull(),
  academicYear: text('academic_year').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type Timetable = typeof timetablesTable.$inferSelect;
export type InsertTimetable = typeof timetablesTable.$inferInsert;

import { relations } from 'drizzle-orm';

export const timetablesRelations = relations(timetablesTable, ({ one }) => ({
  institute: one(institutesTable, {
    fields: [timetablesTable.instituteId],
    references: [institutesTable.id],
  }),
}));
