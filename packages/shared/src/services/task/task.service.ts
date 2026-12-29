import type { Database } from "@repo/drizzle";
import { db } from "@repo/drizzle";
import type { TaskRow } from "@repo/drizzle/schema/task.schema";
import { tasks } from "@repo/drizzle/schema/task.schema";
import { desc, eq } from "drizzle-orm";
import type {
  CreateTaskInput,
  TaskRecord,
  UpdateTaskInput,
} from "./task.model";
import { createTaskInputSchema, updateTaskInputSchema } from "./task.model";

function serializeTask(row: TaskRow): TaskRecord {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    status: row.status,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export class TaskService {
  private readonly database: Database;

  constructor(database: Database = db) {
    this.database = database;
  }

  async list(): Promise<TaskRecord[]> {
    const rows = await this.database
      .select()
      .from(tasks)
      .orderBy(desc(tasks.createdAt));
    return rows.map(serializeTask);
  }

  async getById(id: string): Promise<TaskRecord | null> {
    const [row] = await this.database
      .select()
      .from(tasks)
      .where(eq(tasks.id, id))
      .limit(1);
    return row ? serializeTask(row) : null;
  }

  async create(input: CreateTaskInput): Promise<TaskRecord> {
    const validated = createTaskInputSchema.parse(input);
    const [created] = await this.database
      .insert(tasks)
      .values({
        title: validated.title,
        description: validated.description ?? null,
        status: validated.status,
      })
      .returning();

    if (!created) {
      throw new Error("Failed to create task");
    }

    return serializeTask(created);
  }

  async update(id: string, input: UpdateTaskInput): Promise<TaskRecord | null> {
    const validated = updateTaskInputSchema.parse(input);
    const [updated] = await this.database
      .update(tasks)
      .set({
        ...validated,
        updatedAt: new Date(),
      })
      .where(eq(tasks.id, id))
      .returning();

    return updated ? serializeTask(updated) : null;
  }

  async delete(id: string): Promise<boolean> {
    const rows = await this.database
      .delete(tasks)
      .where(eq(tasks.id, id))
      .returning({ id: tasks.id });
    return rows.length > 0;
  }
}

export const taskService = new TaskService();
