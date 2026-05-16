import {
  boolean,
  index,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

export const otpsTable = pgTable('otps', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: text('email').notNull(),
  code: text('code').notNull(),
  userType: text('user_type').notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  isVerified: boolean('is_verified').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
}, (t) => [
  index('email_user_type_idx').on(t.email, t.userType),
  index('expires_at_idx').on(t.expiresAt),
]);

export type OTP = typeof otpsTable.$inferSelect;
export type InsertOTP = typeof otpsTable.$inferInsert;
