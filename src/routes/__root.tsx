import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Leaf routes supply their own page-specific search and social metadata.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "BE 6 SPORTEQ | Student Project" },
      {
        name: "description",
        content: "Discover BE 6 SPORTEQ range, charging and road-trip details.",
      },
      { name: "author", content: "Student project" },
      { property: "og:title", content: "Mahindra BE 6 SPORTEQ | Go Further" },
      {
        property: "og:description",
        content: "Discover BE 6 SPORTEQ range, charging and road-trip details.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

/**
 * Tidies the address bar.
 *
 * Lovable's publish flow and ad or social links append throwaway query
 * parameters (`?__lovable_receipt=...`, `?utm_source=...`, `?fbclid=...`).
 * They are not part of any page, they make a link ugly to share, and they
 * give crawlers several URLs for one page. Once the page has loaded we drop
 * them with replaceState, which rewrites the address bar without reloading
 * or adding a history entry.
 *
 * Preview hosts (`preview--*.lovable.app`) are left alone, because Lovable's
 * own editor tooling reads those parameters there.
 */
function useTidyUrl() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // On a preview host Lovable's own editor script reads the publish receipt
    // from the address bar, so give it a moment before tidying up. Everywhere
    // else there is nothing waiting on these, so clear them straight away.
    const onPreview = window.location.hostname.includes("preview--");

    const tidy = () => {
      const url = new URL(window.location.href);
      const junk = [...url.searchParams.keys()].filter(
        (key) =>
          key.startsWith("__lovable") ||
          key.startsWith("utm_") ||
          ["fbclid", "gclid", "mc_cid", "mc_eid", "ref"].includes(key),
      );
      if (junk.length === 0) return;

      junk.forEach((key) => url.searchParams.delete(key));
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    };

    if (!onPreview) {
      tidy();
      return;
    }

    const timer = window.setTimeout(tidy, 2500);
    return () => window.clearTimeout(timer);
  }, []);
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  useTidyUrl();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
