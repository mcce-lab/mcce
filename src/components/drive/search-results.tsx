import { memo } from "react";
import { NodeGrid } from "@/components/drive/node-grid";
import { SearchEmptyState } from "@/components/drive/search-empty-state";
import { IncrementalList } from "@/components/incremental-list";
import type { DriveNode } from "@/lib/drive/types";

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
    <IncrementalList items={results} listKey={criteriaKey}>
      {(visible) => (
        <NodeGrid childrenMap={childrenMap} nodes={visible} showPath />
      )}
    </IncrementalList>
  );
}

/** Memoised so a keystroke does not render the old results again before the new ones. */
export const SearchResults = memo(SearchResultList);
