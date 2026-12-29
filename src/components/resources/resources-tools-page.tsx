import { useMemo } from "react";
import { IncrementalList } from "@/components/incremental-list";
import { SectionDividerDots } from "@/components/marketing/section-divider-dots";
import { ResourceBadgeLegend } from "@/components/resources/resource-badge-legend";
import { ResourceCategoryJump } from "@/components/resources/resource-category-jump";
import { ResourceCategorySection } from "@/components/resources/resource-category-section";
import { ResourceEmptyState } from "@/components/resources/resource-empty-state";
import { ResourceFilters } from "@/components/resources/resource-filters";
import { ResourceGrid } from "@/components/resources/resource-grid";
import { ResourceSuggestBlock } from "@/components/resources/resource-suggest-block";
import { ResourcesHero } from "@/components/resources/resources-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { RESOURCE_CATEGORIES } from "@/config/resources/categories";
import {
  RESOURCES_HERO,
  RESOURCES_NOT_SPONSORED,
} from "@/config/resources/copy";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { useResourceResults } from "@/hooks/use-resource-results";
import type {
  ResourceEntry,
  ResourceFilterValues,
} from "@/lib/resources/types";
import { RESOURCES_URL } from "@/lib/seo/resources-head";
import { buildToolsSchema } from "@/lib/seo/resources-schema";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";

interface ResourcesToolsPageProps {
  onChange: (patch: Partial<ResourceFilterValues>) => void;
  onClear: () => void;
  tools: ResourceEntry[];
  values: ResourceFilterValues;
}

export function ResourcesToolsPage({
  onChange,
  onClear,
  tools,
  values,
}: ResourcesToolsPageProps) {
  const { badgeCounts, hasCriteria, isRanked, listKey, results, sections } =
    useResourceResults(tools, values);
  const schema = useMemo(
    () => buildToolsSchema(tools, "MCCE tools", RESOURCES_URL),
    [tools]
  );

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-10 p-4 py-8 sm:p-6 sm:py-14">
      <ResourcesHero
        badge={RESOURCES_HERO.badge}
        description={`${tools.length} tools across ${RESOURCE_CATEGORIES.length} categories, each with its cost up front. ${RESOURCES_NOT_SPONSORED}`}
        highlight={RESOURCES_HERO.highlight}
        title={RESOURCES_HERO.title}
      >
        <ResourceFilters
          badgeCounts={badgeCounts}
          hasCriteria={hasCriteria}
          onChange={onChange}
          onClear={onClear}
          resultCount={results.length}
          showLegendLink
          values={values}
        />
      </ResourcesHero>

      {results.length === 0 ? <ResourceEmptyState onClear={onClear} /> : null}

      {isRanked ? (
        <IncrementalList items={results} listKey={listKey}>
          {(visible) => <ResourceGrid tools={visible} />}
        </IncrementalList>
      ) : null}

      {sections.length > 1 ? (
        <ResourceCategoryJump sections={sections} />
      ) : null}

      {isRanked
        ? null
        : sections.map((section) => (
            <ResourceCategorySection
              key={section.category.id}
              section={section}
            />
          ))}

      <SectionDividerDots />
      <ResourceBadgeLegend />
      <ResourceSuggestBlock />

      <JsonLd data={schema} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: SITE_NAME, url: SITE_URL },
          { name: "Tools", url: RESOURCES_URL },
        ])}
      />
    </main>
  );
}
