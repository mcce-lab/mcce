import type { ReactNode } from "react";
import { SEARCH_RESULTS_MARGIN, SEARCH_RESULTS_STEP } from "@/config/search";
import { useIncrementalList } from "@/hooks/use-incremental-list";

const LIST_WINDOW = {
  margin: SEARCH_RESULTS_MARGIN,
  step: SEARCH_RESULTS_STEP,
} as const;

interface IncrementalListProps<T> {
  children: (visible: T[]) => ReactNode;
  items: T[];
  /** Names what the list is showing; a new one starts from the top again. */
  listKey: string;
}

/** Draws the start of a long list and adds more as the reader nears the end of it. */
export function IncrementalList<T>({
  children,
  items,
  listKey,
}: IncrementalListProps<T>) {
  const { hasMore, sentinelRef, visible } = useIncrementalList(
    items,
    listKey,
    LIST_WINDOW
  );

  return (
    <>
      {children(visible)}
      {hasMore ? <div aria-hidden="true" ref={sentinelRef} /> : null}
    </>
  );
}
