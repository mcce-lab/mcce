import { useQuery } from "@tanstack/react-query";
import type { ComponentProps } from "react";
import { PdfEditorWorkspace } from "@/components/pdf-editor/pdf-editor-workspace";
import { RoutePending } from "@/components/route-pending";
import { editorTreeQueryOptions } from "@/lib/pdf-editor/queries";

type EditorWorkspaceLoaderProps = Omit<
  ComponentProps<typeof PdfEditorWorkspace>,
  "nodes"
>;

/** The file list usually comes with the page. It is fetched here when a screen
 * that was too small for the editor becomes large enough. */
export function EditorWorkspaceLoader(props: EditorWorkspaceLoaderProps) {
  const { data: nodes } = useQuery({
    ...editorTreeQueryOptions,
    throwOnError: true,
  });

  return nodes ? (
    <PdfEditorWorkspace {...props} nodes={nodes} />
  ) : (
    <RoutePending />
  );
}
