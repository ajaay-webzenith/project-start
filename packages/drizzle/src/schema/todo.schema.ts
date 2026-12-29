import { snakeCase, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const todoStatusEnum = ["todo", "progressing", "done"] as const;

export const todos = snakeCase.table("todos", {
  id: uuid().primaryKey().defaultRandom(),
  title: text().notNull(),
  status: text({ enum: todoStatusEnum }).default("todo").notNull(),
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp().defaultNow().notNull(),
});

export type TodoRow = typeof todos.$inferSelect;
export type NewTodoRow = typeof todos.$inferInsert;
