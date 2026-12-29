import { queryOptions } from "@tanstack/react-query";
import {
  selectCategory,
  selectRepos,
  selectThesisTools,
  selectTools,
} from "./slices";
import type { ResourceCategoryId, ResourcesIndex } from "./types";

const RESOURCES_KEY = "resources-index";

async function loadResourcesIndex(): Promise<ResourcesIndex> {
  const module = await import("@/data/resources-index.json");
  return module.default as ResourcesIndex;
}

export const toolsQueryOptions = queryOptions({
  queryFn: async () => selectTools(await loadResourcesIndex()),
  queryKey: [RESOURCES_KEY, "tools"],
  staleTime: Number.POSITIVE_INFINITY,
});

export const reposQueryOptions = queryOptions({
  queryFn: async () => selectRepos(await loadResourcesIndex()),
  queryKey: [RESOURCES_KEY, "repos"],
  staleTime: Number.POSITIVE_INFINITY,
});

export const thesisToolsQueryOptions = queryOptions({
  queryFn: async () => selectThesisTools(await loadResourcesIndex()),
  queryKey: [RESOURCES_KEY, "thesis"],
  staleTime: Number.POSITIVE_INFINITY,
});

export const categoryQueryOptions = (categoryId: ResourceCategoryId) =>
  queryOptions({
    queryFn: async () => selectCategory(await loadResourcesIndex(), categoryId),
    queryKey: [RESOURCES_KEY, "category", categoryId],
    staleTime: Number.POSITIVE_INFINITY,
  });
