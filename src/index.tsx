/** Mounts the React application for development and client-rendered routes. */
import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";

import router from "./router";

// Fail early when the HTML entry point does not provide the expected mount node.
const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Root element not found");
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

// Remove static-only CSS selectors before React takes ownership of the page shell.
delete rootElement.dataset.prerendered;
ReactDOM.createRoot(rootElement).render(app);

export default router;
