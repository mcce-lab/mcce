import { useDeferredValue, useMemo } from "react";
import { filterRepos } from "@/lib/resources/filter";
import { groupByDomain } from "@/lib/resources/group";
import { searchItems } from "@/lib/resources/search";
import type { RepoEntry, RepoFilterValues } from "@/lib/resources/types";

export function useRepoResults(repos: RepoEntry[], values: RepoFilterValues) {
  // The filters respond at once while the cards follow a moment later.
  const domain = useDeferredValue(values.domain);
  const license = useDeferredValue(values.license);
  const maintenance = useDeferredValue(values.maintenance);
  const q = useDeferredValue(values.q ?? "");

  const isRanked = q.trim().length > 0;
  const hasCriteria = isRanked || Boolean(domain || license || maintenance);

  const results = useMemo(
    () => searchItems(filterRepos(repos, { domain, license, maintenance }), q),
    [repos, domain, license, maintenance, q]
  );

  const sections = useMemo(
    () => (isRanked ? [] : groupByDomain(results)),
    [results, isRanked]
  );

  return {
    hasCriteria,
    isRanked,
    listKey: JSON.stringify([q, domain, license, maintenance]),
    results,
    sections,
  };
}
