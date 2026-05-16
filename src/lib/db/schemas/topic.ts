import {
  boolean,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';
import { classTypesTable } from './class_type';

export const topicsTable = pgTable('topics', {
  id: uuid('id').defaultRandom().primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  order: integer('order').notNull().default(0),
  classTypeId: uuid('class_type_id')
    .notNull()
    .references(() => classTypesTable.id, { onDelete: 'cascade' }),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type Topic = typeof topicsTable.$inferSelect;
export type InsertTopic = typeof topicsTable.$inferInsert;

import { relations } from 'drizzle-orm';
import { resourcesTable } from './resource';

export const topicsRelations = relations(topicsTable, ({ one, many }) => ({
  classType: one(classTypesTable, {
    fields: [topicsTable.classTypeId],
    references: [classTypesTable.id],
  }),
  resources: many(resourcesTable),
}));
