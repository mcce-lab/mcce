import { describe, expect, it } from "vitest";
import { estimateSectionSize } from "./estimate-section-size";

describe("estimateSectionSize", () => {
  it("counts rows per grid, since a short grid still takes a whole row", () => {
    const style = estimateSectionSize([4, 1], {
      heading: 50,
      perGrid: 30,
      row: 80,
    });

    expect(style).toEqual({
      "--fixed-size": 110,
      "--row-size": 80,
      "--rows-1": 5,
      "--rows-2": 3,
      "--rows-3": 3,
    });
  });
});
