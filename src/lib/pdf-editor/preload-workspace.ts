import type { QueryClient } from "@tanstack/react-query";
import { isEditorViewport } from "./editor-viewport";
import { editorTreeQueryOptions } from "./queries";

/**
 * Gets the editor and its file list ready while a link to it is hovered or
 * followed. A small screen only shows a notice, so there it fetches neither, and
 * the server cannot tell the two apart.
 */
export async function preloadWorkspace(
  queryClient: QueryClient
): Promise<void> {
  if (import.meta.env.SSR || !isEditorViewport()) {
    return;
  }
  await Promise.all([
    queryClient.ensureQueryData(editorTreeQueryOptions),
    import("@/components/pdf-editor/pdf-editor-workspace"),
  ]);
}
