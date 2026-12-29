import type { CSSProperties } from "react";
import type { SectionSize } from "@/config/deferred-section";

type SectionSizeStyle = CSSProperties &
  Record<
    "--fixed-size" | "--row-size" | "--rows-1" | "--rows-2" | "--rows-3",
    number
  >;

function countRows(gridSizes: number[], columns: number): number {
  return gridSizes.reduce((rows, size) => rows + Math.ceil(size / columns), 0);
}

/** Feeds `.deferred-section` the height to hold for a section with these card grids. */
export function estimateSectionSize(
  gridSizes: number[],
  { heading, perGrid, row }: SectionSize
): SectionSizeStyle {
  return {
    "--fixed-size": heading + perGrid * gridSizes.length,
    "--row-size": row,
    "--rows-1": countRows(gridSizes, 1),
    "--rows-2": countRows(gridSizes, 2),
    "--rows-3": countRows(gridSizes, 3),
  };
}
