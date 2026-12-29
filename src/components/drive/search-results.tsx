import { memo } from "react";
import { NodeGrid } from "@/components/drive/node-grid";
import { SearchEmptyState } from "@/components/drive/search-empty-state";
import { SEARCH_RESULTS_MARGIN, SEARCH_RESULTS_STEP } from "@/config/search";
import { useIncrementalList } from "@/hooks/use-incremental-list";
import type { DriveNode } from "@/lib/drive/types";

const RESULTS_WINDOW = {
  margin: SEARCH_RESULTS_MARGIN,
  step: SEARCH_RESULTS_STEP,
} as const;

interface SearchResultsProps {
  childrenMap: Map<string, DriveNode[]>;
  /** Names the search the results belong to. */
  criteriaKey: string;
  hasCriteria: boolean;
  isLoading: boolean;
  results: DriveNode[];
}

function SearchResultList({
  childrenMap,
  criteriaKey,
  hasCriteria,
  isLoading,
  results,
}: SearchResultsProps) {
  const { hasMore, sentinelRef, visible } = useIncrementalList(
    results,
    criteriaKey,
    RESULTS_WINDOW
  );

  if (!hasCriteria) {
    return (
      <SearchEmptyState
        description="Type a name, or filter by semester, course, material, or file type."
        title="Search the program materials"
      />
    );
  }

  if (isLoading && results.length === 0) {
    return (
      <SearchEmptyState
        description="Results appear as soon as the file index has loaded."
        title="Loading the index"
      />
    );
  }

  if (results.length === 0) {
    return (
      <SearchEmptyState
        description="Try a different search term or clear a filter."
        title="No results"
      />
    );
  }

  return (
    <>
      <NodeGrid childrenMap={childrenMap} nodes={visible} showPath />
      {hasMore ? <div aria-hidden="true" ref={sentinelRef} /> : null}
    </>
  );
}

/** Memoised so a keystroke does not render the old results again before the new ones. */
export const SearchResults = memo(SearchResultList);
