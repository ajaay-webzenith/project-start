import type { Database } from "@repo/drizzle";
import { db } from "@repo/drizzle";
import type { TodoRow } from "@repo/drizzle/schema/todo.schema";
import { todos } from "@repo/drizzle/schema/todo.schema";
import { desc, eq } from "drizzle-orm";
import type {
  CreateTodoInput,
  TodoRecord,
  UpdateTodoInput,
} from "./todo.model";
import { createTodoInputSchema, updateTodoInputSchema } from "./todo.model";

function serializeTodo(row: TodoRow): TodoRecord {
  return {
    id: row.id,
    title: row.title,
    status: row.status,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export class TodoService {
  private readonly database: Database;

  constructor(database: Database = db) {
    this.database = database;
  }

  async list(): Promise<TodoRecord[]> {
    const rows = await this.database
      .select()
      .from(todos)
      .orderBy(desc(todos.createdAt));
    return rows.map(serializeTodo);
  }

  async getById(id: string): Promise<TodoRecord | null> {
    const [row] = await this.database
      .select()
      .from(todos)
      .where(eq(todos.id, id))
      .limit(1);
    return row ? serializeTodo(row) : null;
  }

  async create(input: CreateTodoInput): Promise<TodoRecord> {
    const validated = createTodoInputSchema.parse(input);
    const [created] = await this.database
      .insert(todos)
      .values({
        title: validated.title,
        status: validated.status,
      })
      .returning();

    if (!created) {
      throw new Error("Failed to create todo");
    }

    return serializeTodo(created);
  }

  async update(id: string, input: UpdateTodoInput): Promise<TodoRecord | null> {
    const validated = updateTodoInputSchema.parse(input);
    const [updated] = await this.database
      .update(todos)
      .set({
        ...validated,
        updatedAt: new Date(),
      })
      .where(eq(todos.id, id))
      .returning();

    return updated ? serializeTodo(updated) : null;
  }

  async delete(id: string): Promise<boolean> {
    const rows = await this.database
      .delete(todos)
      .where(eq(todos.id, id))
      .returning({ id: todos.id });
    return rows.length > 0;
  }
}

export const todoService = new TodoService();
