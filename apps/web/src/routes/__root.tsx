import { TooltipProvider } from "@repo/ui/tooltip";
import {
  createRootRouteWithContext,
  HeadContent,
  Link,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { env } from "../env";
import type { RouterContext } from "../router";
import appCss from "../styles/app.css?url";

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: env.VITE_APP_TITLE },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <div className="bg-background text-foreground min-h-screen">
        <header className="border-border border-b">
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
            <Link className="font-semibold tracking-tight" to="/">
              {env.VITE_APP_TITLE}
            </Link>
            <nav
              aria-label="Main navigation"
              className="flex items-center gap-4"
            >
              <Link
                activeProps={{ className: "text-foreground font-medium" }}
                className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                to="/"
              >
                Home
              </Link>
              <Link
                activeProps={{ className: "text-foreground font-medium" }}
                className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                to="/tasks"
              >
                Tasks
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">
          <Outlet />
        </main>
      </div>
    </RootDocument>
  );
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <TooltipProvider>{children}</TooltipProvider>
        <Scripts />
      </body>
    </html>
  );
}
