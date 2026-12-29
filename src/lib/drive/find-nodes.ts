import { filterNodes } from "./filter";
import { searchNodes } from "./search";
import type { DriveNode, SearchFilterValues } from "./types";

export function hasSearchCriteria({
  course,
  kind,
  material,
  q,
  semester,
}: SearchFilterValues): boolean {
  return q.trim().length > 0 || Boolean(semester || course || kind || material);
}

/** What the search page lists for these values, best match first. */
export function findNodes(
  nodes: DriveNode[],
  values: SearchFilterValues
): DriveNode[] {
  if (!hasSearchCriteria(values)) {
    return [];
  }
  const filtered = filterNodes(nodes, {
    courseCode: values.course,
    kind: values.kind,
    materialType: values.material,
    semester: values.semester,
  });
  return searchNodes(filtered, values.q);
}
