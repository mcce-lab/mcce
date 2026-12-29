import { describe, expect, it } from "vitest";
import { THESIS_STAGES } from "@/config/resources/thesis-stages";
import index from "@/data/resources-index.json";
import { countByBadge } from "./facets";
import { selectCategory, selectThesisTools } from "./slices";
import type { ResourcesIndex } from "./types";

const INDEX = index as ResourcesIndex;

describe("selectCategory", () => {
  it("keeps one category and counts badges across the catalog", () => {
    const slice = selectCategory(INDEX, "ml");

    expect(slice.tools).toEqual(
      INDEX.tools.filter((tool) => tool.category === "ml")
    );
    expect(slice.badgeCounts).toEqual(countByBadge(INDEX.tools));
  });
});

describe("selectThesisTools", () => {
  it("keeps every staged tool and every default pick", () => {
    const ids = new Set(selectThesisTools(INDEX).tools.map(({ id }) => id));
    const staged = INDEX.tools.filter((tool) => tool.thesisStages?.length);

    expect(staged.every(({ id }) => ids.has(id))).toBe(true);
    expect(THESIS_STAGES.every((stage) => ids.has(stage.defaultPick))).toBe(
      true
    );
  });
});
