import { todoStatusEnum } from "@repo/drizzle/schema/todo.schema";
import { z } from "zod";

export const todoStatusSchema = z.enum(todoStatusEnum);

export const todoRecordSchema = z.object({
  id: z.uuid(),
  title: z.string().min(1, "Title is required").max(200),
  status: todoStatusSchema,
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

export const createTodoInputSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  status: todoStatusSchema.optional().default("todo"),
});

export const updateTodoInputSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200).optional(),
  status: todoStatusSchema.optional(),
});

export const todoIdParamSchema = z.object({
  id: z.uuid("Invalid todo ID"),
});

export type TodoStatus = z.infer<typeof todoStatusSchema>;
export type TodoRecord = z.infer<typeof todoRecordSchema>;
export type CreateTodoInput = z.input<typeof createTodoInputSchema>;
export type UpdateTodoInput = z.infer<typeof updateTodoInputSchema>;
