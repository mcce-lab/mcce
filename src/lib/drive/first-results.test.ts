import { describe, expect, it } from "vitest";
import { SEARCH_RESULTS_STEP } from "@/config/search";
import index from "@/data/drive-index.json";
import { buildChildrenMap } from "./children-map";
import { findNodes } from "./find-nodes";
import { selectFirstResults } from "./first-results";
import type { DriveIndex } from "./types";

const { nodes } = index as unknown as DriveIndex;

describe("selectFirstResults", () => {
  it.each(["exam", "ceng507", "final solution"])(
    "gives %s the same first screen as the full index",
    (q) => {
      const first = selectFirstResults(nodes, { q });
      const ids = (list: { id: string }[]) =>
        list.slice(0, SEARCH_RESULTS_STEP).map((node) => node.id);

      expect(ids(findNodes(first, { q }))).toEqual(
        ids(findNodes(nodes, { q }))
      );
    }
  );

  it("keeps the item count of every listed folder", () => {
    const values = { kind: "folder", q: "" } as const;
    const full = buildChildrenMap(nodes);
    const partial = buildChildrenMap(selectFirstResults(nodes, values));

    for (const { id } of findNodes(nodes, values).slice(
      0,
      SEARCH_RESULTS_STEP
    )) {
      expect(partial.get(id)?.length).toBe(full.get(id)?.length);
    }
  });

  it("sends nothing when there is nothing to search for", () => {
    expect(selectFirstResults(nodes, { q: "" })).toEqual([]);
  });
});
