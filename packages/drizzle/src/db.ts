import { drizzle } from "drizzle-orm/postgres";
import { env } from "./env";

export const db = drizzle({
  connection: {
    url: env.DATABASE_URL,
    ...(env.DATABASE_SSL === "require" ? { ssl: "require" as const } : {}),
  },
});

export type Database = typeof db;
