import { SEARCH_RESULTS_STEP } from "@/config/search";
import { findNodes } from "./find-nodes";
import { toListingNode } from "./listing-node";
import type { DriveNode, SearchFilterValues } from "./types";

/**
 * The part of the index a direct link to a search needs for its first screen,
 * so the page arrives with results while the browser loads the rest. Contents of
 * the listed folders come along because each card shows its folder's item count.
 */
export function selectFirstResults(
  nodes: DriveNode[],
  values: SearchFilterValues
): DriveNode[] {
  const results = findNodes(nodes, values).slice(0, SEARCH_RESULTS_STEP);
  const ids = new Set(results.map((node) => node.id));
  const contents = nodes.filter(
    (node) => node.parentId && ids.has(node.parentId) && !ids.has(node.id)
  );
  return [...results, ...contents].map((node) => ({
    ...toListingNode(node),
    pathNames: node.pathNames,
  }));
}
