import {
  pgTable,
  timestamp,
  unique,
  uuid,
} from 'drizzle-orm/pg-core';
import { studentsTable } from './student';
import { classTypesTable } from './class_type';

export const studentClassTypesTable = pgTable('student_class_types', {
  id: uuid('id').defaultRandom().primaryKey(),
  studentId: uuid('student_id')
    .notNull()
    .references(() => studentsTable.id, { onDelete: 'cascade' }),
  classTypeId: uuid('class_type_id')
    .notNull()
    .references(() => classTypesTable.id, { onDelete: 'cascade' }),
  assignedAt: timestamp('assigned_at').notNull().defaultNow(),
}, (t) => [
  unique('student_id_class_type_id_idx').on(t.studentId, t.classTypeId),
]);

export type StudentClassType = typeof studentClassTypesTable.$inferSelect;
export type InsertStudentClassType = typeof studentClassTypesTable.$inferInsert;

import { relations } from 'drizzle-orm';

export const studentClassTypesRelations = relations(studentClassTypesTable, ({ one }) => ({
  student: one(studentsTable, {
    fields: [studentClassTypesTable.studentId],
    references: [studentsTable.id],
  }),
  classType: one(classTypesTable, {
    fields: [studentClassTypesTable.classTypeId],
    references: [classTypesTable.id],
  }),
}));
