import {
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';
import { resourceTypeEnum } from './enums';
import { topicsTable } from './topic';

export const resourcesTable = pgTable('resources', {
  id: uuid('id').defaultRandom().primaryKey(),
  title: text('title').notNull(),
  type: resourceTypeEnum('type').notNull(),
  url: text('url').notNull(),
  description: text('description'),
  topicId: uuid('topic_id')
    .references(() => topicsTable.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type Resource = typeof resourcesTable.$inferSelect;
export type InsertResource = typeof resourcesTable.$inferInsert;

import { relations } from 'drizzle-orm';

export const resourcesRelations = relations(resourcesTable, ({ one }) => ({
  topic: one(topicsTable, {
    fields: [resourcesTable.topicId],
    references: [topicsTable.id],
  }),
}));
