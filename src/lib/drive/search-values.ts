import { readOptionalString } from "@/lib/search-params";
import type {
  DriveNodeKind,
  FilePreviewSearch,
  MaterialType,
  SearchFilterValues,
} from "./types";

export function readSearchValues(
  search: Record<string, unknown>
): SearchFilterValues & FilePreviewSearch {
  return {
    course: readOptionalString(search.course),
    file: readOptionalString(search.file),
    kind: readOptionalString(search.kind) as DriveNodeKind | undefined,
    material: readOptionalString(search.material) as MaterialType | undefined,
    q: typeof search.q === "string" ? search.q : "",
    semester: readOptionalString(search.semester),
  };
}
