import { useDeferredValue, useMemo } from "react";
import { buildChildrenMap } from "@/lib/drive/children-map";
import { buildFacetOptions } from "@/lib/drive/facets";
import { filterNodes } from "@/lib/drive/filter";
import { findNodes, hasSearchCriteria } from "@/lib/drive/find-nodes";
import type { DriveNode, SearchFilterValues } from "@/lib/drive/types";

export function useDriveSearch(nodes: DriveNode[], values: SearchFilterValues) {
  const { semester, course, kind, material } = values;
  // The field keeps up with typing while the results follow a moment later.
  const q = useDeferredValue(values.q);

  const facets = useMemo(() => buildFacetOptions(nodes), [nodes]);
  const childrenMap = useMemo(() => buildChildrenMap(nodes), [nodes]);

  const courseOptions = useMemo(() => {
    if (!semester) {
      return facets.courses;
    }
    return buildFacetOptions(filterNodes(nodes, { semester })).courses;
  }, [nodes, facets.courses, semester]);

  const results = useMemo(
    () => findNodes(nodes, { course, kind, material, q, semester }),
    [nodes, q, semester, course, kind, material]
  );

  return {
    childrenMap,
    courseOptions,
    criteriaKey: JSON.stringify([q, semester, course, kind, material]),
    facets,
    hasCriteria: hasSearchCriteria({ course, kind, material, q, semester }),
    results,
  };
}
