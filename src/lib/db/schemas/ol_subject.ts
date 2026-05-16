import {
  boolean,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

export const olSubjectsTable = pgTable('ol_subjects', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull().unique(),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type OLSubject = typeof olSubjectsTable.$inferSelect;
export type InsertOLSubject = typeof olSubjectsTable.$inferInsert;

import { relations } from 'drizzle-orm';
import { freeResourcesTable } from './free_resource';

export const olSubjectsRelations = relations(olSubjectsTable, ({ many }) => ({
  resources: many(freeResourcesTable),
}));
