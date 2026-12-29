import type { QueryClient } from "@tanstack/react-query";
import { driveIndexQueryOptions } from "./queries";

/**
 * Starts the index download as soon as a link is hovered or followed. Skipped on
 * the server, where loader data would be written into the page's HTML.
 */
export function prefetchDriveIndex(queryClient: QueryClient): void {
  if (import.meta.env.SSR) {
    return;
  }
  queryClient.prefetchQuery(driveIndexQueryOptions);
}
