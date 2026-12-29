import { useQuery } from "@tanstack/react-query";
import type { ComponentProps } from "react";
import { lazy, Suspense } from "react";
import type { PdfEditorWorkspace } from "@/components/pdf-editor/pdf-editor-workspace";
import { RoutePending } from "@/components/route-pending";
import { editorTreeQueryOptions } from "@/lib/pdf-editor/queries";

const LazyWorkspace = lazy(async () => ({
  default: (await import("@/components/pdf-editor/pdf-editor-workspace"))
    .PdfEditorWorkspace,
}));

type EditorWorkspaceLoaderProps = Omit<
  ComponentProps<typeof PdfEditorWorkspace>,
  "nodes"
>;

/** Fetches the editor and its file list only once a screen has room for them. */
export function EditorWorkspaceLoader(props: EditorWorkspaceLoaderProps) {
  const { data: nodes } = useQuery({
    ...editorTreeQueryOptions,
    throwOnError: true,
  });

  return (
    <Suspense fallback={<RoutePending />}>
      {nodes ? <LazyWorkspace {...props} nodes={nodes} /> : <RoutePending />}
    </Suspense>
  );
}
