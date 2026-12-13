import { expect, it as test } from "vitest";
import { MARGIN_SKETCHES } from "@/config/margin-pattern";
import { shuffleMarginSketches } from "./shuffle-margin-sketches";

test("uses each sketch once across two balanced margins", () => {
  const { left, right } = shuffleMarginSketches([]);
  expect(left).toHaveLength(right.length);
  expect([...left, ...right].sort()).toEqual([...MARGIN_SKETCHES].sort());
});

test("keeps the last visible pair out of both top positions", () => {
  for (const first of MARGIN_SKETCHES) {
    for (const second of MARGIN_SKETCHES) {
      const previous = [first, second];
      const { left, right } = shuffleMarginSketches(previous);
      expect(previous).not.toContain(left[0]);
      expect(previous).not.toContain(right[0]);
    }
  }
});
