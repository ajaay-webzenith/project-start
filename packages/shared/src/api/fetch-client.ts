import createFetchClient from "openapi-fetch";
import type { paths } from "../openapi/schema";

function resolveApiBaseUrl(): string {
  const viteEnv = (
    import.meta as ImportMeta & { env?: Record<string, string | undefined> }
  ).env;

  if (viteEnv?.VITE_API_URL) {
    return viteEnv.VITE_API_URL;
  }

  if (typeof process !== "undefined" && process.env?.VITE_API_URL) {
    return process.env.VITE_API_URL;
  }

  return "http://localhost:4000";
}

export const fetchClient = createFetchClient<paths>({
  baseUrl: resolveApiBaseUrl(),
});
