import { createRouter } from "@tanstack/react-router";

import { routeTree } from "./RouteTree";

/** Application router with scroll restoration and route-level not-found handling. */
const router = createRouter({
  routeTree,
  scrollRestoration: true,
  defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default router;
