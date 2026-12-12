import { lazy, Suspense, useState } from "react";
import { createRootRoute, createRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { GlobalStyle } from "./style";
import {
  Footer,
  Navigation,
  Loading,
  ErrorBoundary,
  RouteAnnouncer,
  RouteAnnouncerProvider,
  RouteFocusHandler,
} from "./components";
import AppWrapper from "./AppWrapper";
import Main from "./Main";
import AppStore from "./AppStore";
// Build-time rendering needs the homepage synchronously; other routes stay lazy.
import Home from "./pages/Home";
const About = lazy(() => import("./pages/About"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const Press = lazy(() => import("./pages/Press"));
const Project = lazy(() => import("./pages/Project"));
const Error404 = lazy(() => import("./pages/Error404"));

/** Creates an isolated QueryClient per application mount (browser, SSR, or test). */
const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
        refetchOnWindowFocus: false,
        retry: 1,
      },
    },
  });

/** Renders the common shell and the active route inside shared providers. */
function RootLayout() {
  const [queryClient] = useState(createQueryClient);
  const pathname = useRouterState({
    // The requested location can change while the previous Outlet is still mounted.
    select: (state) =>
      state.resolvedLocation?.pathname ?? state.location.pathname,
  });

  return (
    <QueryClientProvider client={queryClient}>
      <AppStore>
        <RouteAnnouncerProvider>
          <AppWrapper>
            <GlobalStyle />
            <Main id="main">
              <RouteFocusHandler pathname={pathname}>
                <ErrorBoundary key={pathname}>
                  <Suspense fallback={<Loading />}>
                    <Outlet />
                  </Suspense>
                </ErrorBoundary>
              </RouteFocusHandler>
            </Main>
            <Footer />
            <Navigation />
            <RouteAnnouncer />
          </AppWrapper>
        </RouteAnnouncerProvider>
      </AppStore>
    </QueryClientProvider>
  );
}

const rootRoute = createRootRoute({
  component: RootLayout,
  notFoundComponent: Error404,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: About,
});

const portfolioRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/portfolio",
  component: Portfolio,
});

const projectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/portfolio/project/$project",
  component: Project,
});

const pressRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/press",
  component: Press,
});

/** Route definitions shared by browser navigation, tests, and homepage prerendering. */
const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute,
  portfolioRoute,
  projectRoute,
  pressRoute,
]);

export { routeTree };
