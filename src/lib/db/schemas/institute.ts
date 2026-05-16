import {
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

export const institutesTable = pgTable('institutes', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  location: text('location').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type Institute = typeof institutesTable.$inferSelect;
export type InsertInstitute = typeof institutesTable.$inferInsert;

import { relations } from 'drizzle-orm';
import { timetablesTable } from './timetable';

export const institutesRelations = relations(institutesTable, ({ many }) => ({
  timetables: many(timetablesTable),
}));
