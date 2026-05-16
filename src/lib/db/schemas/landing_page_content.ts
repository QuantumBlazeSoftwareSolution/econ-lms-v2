import {
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

export const landingPageContentTable = pgTable('landing_page_content', {
  id: uuid('id').defaultRandom().primaryKey(),
  section: text('section').notNull().unique(),
  content: jsonb('content').notNull(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type LandingPageContent = typeof landingPageContentTable.$inferSelect;
export type InsertLandingPageContent = typeof landingPageContentTable.$inferInsert;
