import { serve } from "@hono/node-server";
import { env } from "./env";
import { app } from "./index";

serve(
  {
    fetch: app.fetch,
    port: env.API_PORT,
  },
  (info) => {
    process.stdout.write(
      `API server running at http://localhost:${info.port}\n`
    );
  }
);
