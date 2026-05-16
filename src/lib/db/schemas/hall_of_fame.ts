import {
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

export const hallOfFameTable = pgTable('hall_of_fame', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  district: text('district').notNull(),
  academicYear: text('academic_year').notNull(),
  islandRank: integer('island_rank'),
  districtRank: integer('district_rank'),
  imageUrl: text('image_url'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type HallOfFame = typeof hallOfFameTable.$inferSelect;
export type InsertHallOfFame = typeof hallOfFameTable.$inferInsert;
