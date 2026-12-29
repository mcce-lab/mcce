import { createFileRoute } from "@tanstack/react-router";
import { useCallback } from "react";
import { FilePreviewHost } from "@/components/drive/file-preview-host";
import { SearchFilters } from "@/components/drive/search-filters";
import { SearchResults } from "@/components/drive/search-results";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { useDriveIndex } from "@/hooks/use-drive-index";
import { useDriveSearch } from "@/hooks/use-drive-search";
import { loadFirstResults } from "@/lib/drive/load-first-results";
import { prefetchDriveIndex } from "@/lib/drive/prefetch-index";
import { readSearchValues } from "@/lib/drive/search-values";
import type { DriveNode, SearchFilterValues } from "@/lib/drive/types";
import { buildPageMeta } from "@/lib/seo/meta";
import { formatPageTitle } from "@/lib/seo/page-title";

const SEARCH_URL = `${SITE_URL}/search`;

export const Route = createFileRoute("/search")({
  component: SearchPage,
  head: () => ({
    links: [{ href: SEARCH_URL, rel: "canonical" }],
    meta: buildPageMeta({
      description:
        "Search MCCE program materials by name, semester, course, material, or file type.",
      robots: "noindex, follow",
      title: formatPageTitle("Search", SITE_NAME),
      url: SEARCH_URL,
    }),
  }),
  loader: ({ context, location }) => {
    prefetchDriveIndex(context.queryClient);
    // The browser gets the whole index, so only a page load needs these.
    return import.meta.env.SSR
      ? loadFirstResults(readSearchValues(location.search))
      : undefined;
  },
  validateSearch: readSearchValues,
});

const NO_NODES: DriveNode[] = [];

function SearchPage() {
  const index = useDriveIndex();
  const firstResults = Route.useLoaderData();
  const nodes = index ?? firstResults ?? NO_NODES;
  const values = Route.useSearch();
  const navigate = Route.useNavigate();

  const {
    childrenMap,
    courseOptions,
    criteriaKey,
    facets,
    hasCriteria,
    results,
  } = useDriveSearch(nodes, values);

  // Typing replaces history so the back button steps between filter states,
  // not between characters; select changes push.
  const handleChange = useCallback(
    (patch: Partial<SearchFilterValues>) => {
      navigate({
        replace: "q" in patch,
        search: (prev) => ({ ...prev, ...patch }),
      });
    },
    [navigate]
  );

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-4 p-4 sm:p-6">
      <h1 className="font-head text-xl sm:text-2xl">Search</h1>

      <SearchFilters
        courseOptions={courseOptions}
        facets={facets}
        onChange={handleChange}
        values={values}
      />

      <SearchResults
        childrenMap={childrenMap}
        criteriaKey={criteriaKey}
        hasCriteria={hasCriteria}
        isLoading={!index}
        results={results}
      />

      <FilePreviewHost nodes={nodes} />
    </main>
  );
}
