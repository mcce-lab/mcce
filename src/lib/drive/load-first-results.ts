import { selectFirstResults } from "./first-results";
import type { DriveIndex, DriveNode, SearchFilterValues } from "./types";

export async function loadFirstResults(
  values: SearchFilterValues
): Promise<DriveNode[]> {
  const module = await import("@/data/drive-index.json");
  const index = module.default as DriveIndex;
  return selectFirstResults(index.nodes, values);
}
