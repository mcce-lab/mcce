import { EDITOR_VIEWPORT_QUERY } from "@/config/pdf-editor";

export function isEditorViewport(): boolean {
  return window.matchMedia(EDITOR_VIEWPORT_QUERY).matches;
}
