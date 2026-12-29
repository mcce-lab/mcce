import { useDeferredValue, useMemo } from "react";
import { countByBadge } from "@/lib/resources/facets";
import { filterResources } from "@/lib/resources/filter";
import { groupByCategory } from "@/lib/resources/group";
import { searchItems } from "@/lib/resources/search";
import type {
  ResourceEntry,
  ResourceFilterValues,
} from "@/lib/resources/types";

export function useResourceResults(
  tools: ResourceEntry[],
  values: ResourceFilterValues
) {
  // The filters respond at once while the cards follow a moment later.
  const badge = useDeferredValue(values.badge);
  const category = useDeferredValue(values.category);
  const q = useDeferredValue(values.q ?? "");

  const badgeCounts = useMemo(() => countByBadge(tools), [tools]);

  // A query shows one ranked list; without one, every category is a section.
  const isRanked = q.trim().length > 0;
  const hasCriteria = isRanked || Boolean(category) || Boolean(badge?.length);

  const results = useMemo(
    () => searchItems(filterResources(tools, { badge, category }), q),
    [tools, badge, category, q]
  );

  const sections = useMemo(
    () => (isRanked ? [] : groupByCategory(results)),
    [results, isRanked]
  );

  return {
    badgeCounts,
    hasCriteria,
    isRanked,
    listKey: JSON.stringify([q, category, badge]),
    results,
    sections,
  };
}
