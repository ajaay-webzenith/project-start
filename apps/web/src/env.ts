import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

const runtimeEnv =
  typeof import.meta.env === "undefined" ? process.env : import.meta.env;

export const env = createEnv({
  clientPrefix: "VITE_",
  client: {
    VITE_API_URL: z.url(),
    VITE_APP_TITLE: z.string().min(1),
  },
  runtimeEnv,
  emptyStringAsUndefined: true,
});
