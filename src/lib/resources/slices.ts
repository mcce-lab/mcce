import { THESIS_STAGES } from "@/config/resources/thesis-stages";
import { countByBadge } from "./facets";
import type {
  BadgeFilter,
  RepoEntry,
  ResourceCategoryId,
  ResourceEntry,
  ResourcesIndex,
} from "./types";

/**
 * Loader data is written into each page's HTML, so every page takes only the
 * part of the catalog it shows.
 */
export interface ToolsSlice {
  tools: ResourceEntry[];
}

export interface ReposSlice {
  repos: RepoEntry[];
}

export interface CategorySlice extends ToolsSlice {
  /** Counted across the whole catalog, which the slice itself no longer holds. */
  badgeCounts: Record<BadgeFilter, number>;
}

const DEFAULT_PICKS = new Set(THESIS_STAGES.map((stage) => stage.defaultPick));

export function selectTools({ tools }: ResourcesIndex): ToolsSlice {
  return { tools };
}

export function selectRepos({ repos }: ResourcesIndex): ReposSlice {
  return { repos };
}

export function selectCategory(
  { tools }: ResourcesIndex,
  categoryId: ResourceCategoryId
): CategorySlice {
  return {
    badgeCounts: countByBadge(tools),
    tools: tools.filter((tool) => tool.category === categoryId),
  };
}

/** Tools tagged with a stage, plus any default pick that carries no tag. */
export function selectThesisTools({ tools }: ResourcesIndex): ToolsSlice {
  return {
    tools: tools.filter(
      (tool) => tool.thesisStages?.length || DEFAULT_PICKS.has(tool.id)
    ),
  };
}
