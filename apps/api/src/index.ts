import { Hono } from "hono";
import { cors } from "hono/cors";
import { env } from "./env";
import { todoRouter } from "./routes/todo.router";

const app = new Hono();

app.use(
  "*",
  cors({
    origin: env.CORS_ORIGIN,
    allowMethods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
  })
);

app.get("/health", (c) =>
  c.json({
    status: "ok",
    timestamp: new Date().toISOString(),
  })
);

app.route("/todos", todoRouter);

app.notFound((c) => c.json({ error: "Route not found" }, 404));

app.onError((error, c) => {
  const message =
    error instanceof Error ? error.message : "Internal server error";
  return c.json({ error: message }, 500);
});

export { app };
