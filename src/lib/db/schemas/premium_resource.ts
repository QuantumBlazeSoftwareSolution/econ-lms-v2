import {
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
  pgEnum,
} from 'drizzle-orm/pg-core';
import { premiumCoursesTable } from './premium_course';
import { relations } from 'drizzle-orm';
import { resourceTypeEnum } from './enums';

export const premiumResourcesTable = pgTable('premium_resources', {
  id: uuid('id').defaultRandom().primaryKey(),
  courseId: uuid('course_id').references(() => premiumCoursesTable.id, { onDelete: 'cascade' }).notNull(),
  title: text('title').notNull(),
  description: text('description'),
  type: resourceTypeEnum('type').notNull(),
  url: text('url').notNull(),
  thumbnailUrl: text('thumbnail_url'),
  order: integer('order').notNull().default(0),
  duration: text('duration'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export const premiumResourcesRelations = relations(premiumResourcesTable, ({ one }) => ({
  course: one(premiumCoursesTable, {
    fields: [premiumResourcesTable.courseId],
    references: [premiumCoursesTable.id],
  }),
}));

export type PremiumResource = typeof premiumResourcesTable.$inferSelect;
export type InsertPremiumResource = typeof premiumResourcesTable.$inferInsert;
