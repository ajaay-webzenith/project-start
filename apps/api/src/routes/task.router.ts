import { zValidator } from "@hono/zod-validator";
import {
  createTaskInputSchema,
  taskIdParamSchema,
  updateTaskInputSchema,
} from "@repo/shared/services/task/task.model";
import { taskService } from "@repo/shared/services/task/task.service";
import { Hono } from "hono";

const taskRouter = new Hono();

taskRouter.get("/", async (c) => {
  const data = await taskService.list();
  return c.json(data);
});

taskRouter.get("/:id", zValidator("param", taskIdParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  const record = await taskService.getById(id);

  if (!record) {
    return c.json({ error: "Task not found" }, 404);
  }

  return c.json(record);
});

taskRouter.post("/", zValidator("json", createTaskInputSchema), async (c) => {
  const input = c.req.valid("json");
  const record = await taskService.create(input);
  return c.json(record, 201);
});

taskRouter.patch(
  "/:id",
  zValidator("param", taskIdParamSchema),
  zValidator("json", updateTaskInputSchema),
  async (c) => {
    const { id } = c.req.valid("param");
    const input = c.req.valid("json");
    const record = await taskService.update(id, input);

    if (!record) {
      return c.json({ error: "Task not found" }, 404);
    }

    return c.json(record);
  }
);

taskRouter.delete("/:id", zValidator("param", taskIdParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  const deleted = await taskService.delete(id);

  if (!deleted) {
    return c.json({ error: "Task not found" }, 404);
  }

  return c.json({ success: true });
});

export { taskRouter };
