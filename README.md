# Webzenith TanStack Start Monorepo

TypeScript monorepo built with **TanStack Start**, **Hono**, **Drizzle ORM**, **TanStack Query**, **OpenAPI**, **Zustand**, **shadcn/ui**, **Turborepo**, **Biome + Ultracite**, and **Playwright**, following the Webzenith Engineering Handbook.

## Architecture

```text
apps/
  web/        -> TanStack Start web app (SSR + TanStack Router + TanStack Query + Zustand)
  api/        -> Hono REST API + OpenAPI 3.1 contract

packages/
  drizzle/    -> PostgreSQL schema definitions and Drizzle client (@repo/drizzle)
  shared/     -> OOP domain services, Zod models, OpenAPI types & $api client (@repo/shared)
  ui/         -> Shared shadcn/ui primitives (@repo/ui)
  tsconfig/   -> Shared strict TypeScript configurations (@repo/tsconfig)
```

## Canonical Feature Flow

Every feature follows this exact sequence:

1. Database Schema (`packages/drizzle/src/schema/<domain>.schema.ts`)
2. Domain Model (`packages/shared/src/services/<domain>/<domain>.model.ts`)
3. Domain Service (`packages/shared/src/services/<domain>/<domain>.service.ts`) — OOP class + singleton
4. API Router (`apps/api/src/routes/<domain>.router.ts`) — thin Hono router + Zod validation
5. OpenAPI Spec & Types (`apps/api/openapi/schema.yaml` -> `pnpm openapi:generate`)
6. Query Hooks (`apps/web/src/routes/<feature>/_query/<domain>.query.ts`)
7. UI Components & Route (`apps/web/src/routes/<feature>/`)

## Quick Start

```bash
cp .env.example .env
docker compose up -d
pnpm install
pnpm db:push
pnpm dev
```

- Web App (TanStack Start): `http://localhost:3000`
- API Server (Hono): `http://localhost:4000`

## Quality Commands

```bash
pnpm openapi:generate   # Regenerate packages/shared/src/openapi/schema.ts from OpenAPI YAML
pnpm lint               # Biome + Ultracite lint checks
pnpm format             # Biome format
pnpm typecheck          # TypeScript check across all apps and packages
pnpm build              # Turborepo production build
pnpm test:e2e           # Playwright E2E tests
```
