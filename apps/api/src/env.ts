import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

const rootEnvPath = resolve(process.cwd(), "../../.env");
const localEnvPath = resolve(process.cwd(), ".env");

if (existsSync(rootEnvPath)) {
  process.loadEnvFile(rootEnvPath);
} else if (existsSync(localEnvPath)) {
  process.loadEnvFile(localEnvPath);
}

export const env = createEnv({
  server: {
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
    DATABASE_URL: z.url(),
    API_PORT: z.coerce.number().int().positive().default(4000),
    CORS_ORIGIN: z.url(),
  },
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});
