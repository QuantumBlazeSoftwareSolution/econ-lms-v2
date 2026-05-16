import {
  boolean,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

export const premiumCoursesTable = pgTable('premium_courses', {
  id: uuid('id').defaultRandom().primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  price: integer('price').notNull(), // Store price in cents or full LKR
  oldPrice: integer('old_price'),
  imageUrl: text('image_url'),
  teacherName: text('teacher_name').notNull().default('Krishan Kasthuriarachchi'),
  duration: text('duration').notNull().default('30 days access'),
  order: integer('order').notNull().default(0),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

import { relations } from 'drizzle-orm';
import { premiumPurchasesTable } from './premium_purchase';
import { premiumResourcesTable } from './premium_resource';

export const premiumCoursesRelations = relations(premiumCoursesTable, ({ many }) => ({
  purchases: many(premiumPurchasesTable),
  resources: many(premiumResourcesTable),
}));

export type PremiumCourse = typeof premiumCoursesTable.$inferSelect;
export type InsertPremiumCourse = typeof premiumCoursesTable.$inferInsert;
