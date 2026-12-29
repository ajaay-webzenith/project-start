import { pgEnum, snakeCase, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const taskStatusEnum = pgEnum("task_status", [
  "todo",
  "in_progress",
  "done",
]);

export const tasks = snakeCase.table("tasks", {
  id: uuid().primaryKey().defaultRandom(),
  title: text().notNull(),
  description: text(),
  status: taskStatusEnum().default("todo").notNull(),
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp().defaultNow().notNull(),
});

export type TaskRow = typeof tasks.$inferSelect;
export type NewTaskRow = typeof tasks.$inferInsert;
