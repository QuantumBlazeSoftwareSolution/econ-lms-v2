import {
  boolean,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

export const coursesTable = pgTable('courses', {
  id: uuid('id').defaultRandom().primaryKey(),
  year: text('year').notNull(),
  title: text('title').notNull(),
  status: text('status').notNull(),
  description: text('description').notNull(),
  schedule: text('schedule').notNull(),
  color: text('color').notNull(),
  order: integer('order').notNull().default(0),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type Course = typeof coursesTable.$inferSelect;
export type InsertCourse = typeof coursesTable.$inferInsert;
