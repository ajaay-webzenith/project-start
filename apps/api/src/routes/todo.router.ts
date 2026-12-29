import { zValidator } from "@hono/zod-validator";
import {
  createTodoInputSchema,
  todoIdParamSchema,
  updateTodoInputSchema,
} from "@repo/shared/services/todo/todo.model";
import { todoService } from "@repo/shared/services/todo/todo.service";
import { Hono } from "hono";

const todoRouter = new Hono();

todoRouter.get("/", async (c) => {
  const data = await todoService.list();
  return c.json(data);
});

todoRouter.get("/:id", zValidator("param", todoIdParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  const record = await todoService.getById(id);

  if (!record) {
    return c.json({ error: "Todo not found" }, 404);
  }

  return c.json(record);
});

todoRouter.post("/", zValidator("json", createTodoInputSchema), async (c) => {
  const input = c.req.valid("json");
  const record = await todoService.create(input);
  return c.json(record, 201);
});

todoRouter.patch(
  "/:id",
  zValidator("param", todoIdParamSchema),
  zValidator("json", updateTodoInputSchema),
  async (c) => {
    const { id } = c.req.valid("param");
    const input = c.req.valid("json");
    const record = await todoService.update(id, input);

    if (!record) {
      return c.json({ error: "Todo not found" }, 404);
    }

    return c.json(record);
  }
);

todoRouter.delete("/:id", zValidator("param", todoIdParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  const deleted = await todoService.delete(id);

  if (!deleted) {
    return c.json({ error: "Todo not found" }, 404);
  }

  return c.json({ success: true });
});

export { todoRouter };
