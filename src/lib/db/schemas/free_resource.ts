import {
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';
import { resourceTypeEnum } from './enums';
import { olSubjectsTable } from './ol_subject';

export const freeResourcesTable = pgTable('free_resources', {
  id: uuid('id').defaultRandom().primaryKey(),
  title: text('title').notNull(),
  type: resourceTypeEnum('type').notNull(),
  url: text('url').notNull(),
  description: text('description'),
  views: integer('views').notNull().default(0),
  level: text('level').notNull().default('Advanced Level'),
  olSubjectId: uuid('ol_subject_id')
    .references(() => olSubjectsTable.id),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type FreeResource = typeof freeResourcesTable.$inferSelect;
export type InsertFreeResource = typeof freeResourcesTable.$inferInsert;

import { relations } from 'drizzle-orm';

export const freeResourcesRelations = relations(freeResourcesTable, ({ one }) => ({
  olSubject: one(olSubjectsTable, {
    fields: [freeResourcesTable.olSubjectId],
    references: [olSubjectsTable.id],
  }),
}));
