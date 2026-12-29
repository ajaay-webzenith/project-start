import { Badge } from "@repo/ui/badge";
import { buttonVariants } from "@repo/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@repo/ui/card";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const architectureLayers = [
  {
    layer: "Database Schema",
    location: "packages/drizzle/src/schema/task.schema.ts",
    description: "PostgreSQL tables and enums defined first with Drizzle ORM.",
  },
  {
    layer: "Domain Model & Service",
    location: "packages/shared/src/services/task/",
    description:
      "Zod DTO schemas and class-based OOP TaskService singleton owning all business logic.",
  },
  {
    layer: "Hono API + OpenAPI",
    location: "apps/api/src/routes/task.router.ts",
    description:
      "Thin transport layer with @hono/zod-validator and generated OpenAPI contract types.",
  },
  {
    layer: "TanStack Start + Query",
    location: "apps/web/src/routes/tasks/",
    description:
      "Typed $api hooks via openapi-react-query, Zustand UI state, and shared @repo/ui primitives.",
  },
];

function HomePage() {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <Badge variant="secondary">Webzenith Monorepo + TanStack Start</Badge>
        <h1 className="text-3xl font-bold tracking-tight">
          TypeScript Full-Stack Starter
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Built on the official TanStack Start architecture and the Webzenith
          Engineering Handbook: Database Schema, OOP Domain Services, Hono API,
          OpenAPI client generation, and TanStack Query SSR integration.
        </p>
        <div className="flex items-center gap-3">
          <Link className={buttonVariants()} to="/tasks">
            Open Tasks Example
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {architectureLayers.map((item) => (
          <Card key={item.layer}>
            <CardHeader>
              <CardTitle>{item.layer}</CardTitle>
              <CardDescription className="font-mono text-xs">
                {item.location}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                {item.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
