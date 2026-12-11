import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";

import { VisuallyHidden } from "../Typography";

type RouteAnnouncerContextValue = {
  announcement: string;
  announce: (text: string) => void;
};

const RouteAnnouncerContext = createContext<RouteAnnouncerContextValue>({
  announcement: "",
  announce: () => {},
});

/** Scopes route announcements to one React tree rather than module-global listeners. */
const RouteAnnouncerProvider = ({ children }: { children: ReactNode }) => {
  const [announcement, setAnnouncement] = useState("");
  const frameRef = useRef<number | null>(null);

  const announce = useCallback((text: string) => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
    }
    // Clear briefly first so consecutive identical titles still announce reliably.
    setAnnouncement("");
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      setAnnouncement(text ? `Navigated to ${text}` : "");
    });
  }, []);

  useEffect(
    () => () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    },
    [],
  );

  const value = useMemo(
    () => ({ announcement, announce }),
    [announcement, announce],
  );

  return (
    <RouteAnnouncerContext.Provider value={value}>
      {children}
    </RouteAnnouncerContext.Provider>
  );
};

/** Accessible live region that announces page title changes after client-side navigation. */
const RouteAnnouncer = () => {
  const { announcement } = useContext(RouteAnnouncerContext);

  return (
    <VisuallyHidden
      as="div"
      id="route-announcer"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {announcement}
    </VisuallyHidden>
  );
};

/**
 * Manages focus placement and route announcements across page transitions.
 * Orients keyboard and screen-reader users to the top heading or main content. */
function RouteFocusHandler({
  pathname,
  children,
}: {
  pathname: string;
  children: ReactNode;
}) {
  const { announce } = useContext(RouteAnnouncerContext);
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;

    let observer: MutationObserver | null = null;
    let announceTimer: ReturnType<typeof setTimeout> | null = null;

    const focusTarget = () => {
      const heading = document.querySelector<HTMLElement>(
        'main h1, main [role="alert"]',
      );
      if (heading) {
        if (!heading.hasAttribute("tabindex")) {
          heading.setAttribute("tabindex", "-1");
        }
        // The router owns scroll reset and Back/Forward restoration.
        heading.focus({ preventScroll: true });
        // Defer announcement until passive Seo effects have updated document.title.
        if (announceTimer) clearTimeout(announceTimer);
        announceTimer = setTimeout(() => {
          announce(document.title || heading.textContent?.trim() || "");
        }, 0);
        return true;
      }
      return false;
    };

    // Attempt immediate focus once the route component renders.
    const focused = focusTarget();

    if (!focused) {
      // Fall back to focusing the main container while async route content resolves.
      const main = document.getElementById("main");
      main?.focus({ preventScroll: true });

      // Observe main until the primary h1 mounts from an asynchronous fetch or suspense boundary.
      if (main && typeof MutationObserver !== "undefined") {
        observer = new MutationObserver(() => {
          if (focusTarget()) {
            observer?.disconnect();
            observer = null;
          }
        });
        observer.observe(main, { childList: true, subtree: true });
      }
    }

    return () => {
      if (announceTimer) {
        clearTimeout(announceTimer);
      }
      if (observer) {
        observer.disconnect();
      }
    };
  }, [pathname, announce]);

  return <>{children}</>;
}

export { RouteAnnouncer, RouteAnnouncerProvider, RouteFocusHandler };

