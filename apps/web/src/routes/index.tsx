import { Badge } from "@repo/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@repo/ui/card";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const architectureLayers = [
  {
    layer: "Database Schema",
    location: "packages/drizzle/src/schema/todo.schema.ts",
    description: "PostgreSQL todos table with text enum status and snake_case.",
  },
  {
    layer: "Domain Model & Service",
    location: "packages/shared/src/services/todo/",
    description:
      "Zod schemas and OOP TodoService singleton owning all CRUD logic.",
  },
  {
    layer: "Hono API + OpenAPI",
    location: "apps/api/src/routes/todo.router.ts",
    description:
      "Thin transport layer with @hono/zod-validator and generated OpenAPI contract types.",
  },
  {
    layer: "TanStack Start + Query",
    location: "apps/web/src/routes/",
    description:
      "Typed $api hooks via openapi-react-query, React DOM, and shadcn @repo/ui primitives.",
  },
];

function HomePage() {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <Badge variant="secondary">Webzenith Monorepo + TanStack Start</Badge>
        <h1 className="text-3xl font-bold tracking-tight">
          Todo App — Full-Stack TypeScript
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Built step-by-step on TanStack Start and the Webzenith architecture:
          Drizzle Schema, OOP TodoService, Hono API, OpenAPI client generation,
          and TanStack Query.
        </p>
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
