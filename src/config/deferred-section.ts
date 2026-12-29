/** Expected pixel heights inside a section, measured from the rendered page. */
export interface SectionSize {
  /** The section's own heading. */
  heading: number;
  /** Everything a grid adds besides its rows, such as a subheading. */
  perGrid: number;
  /** One row of cards with the gap under it, at one, two, and three columns. */
  row: number;
}

export const EXAM_SECTION_SIZE: SectionSize = {
  heading: 54,
  perGrid: 36,
  row: 84,
};
export const RECENT_GROUP_SIZE: SectionSize = {
  heading: 0,
  perGrid: 20,
  row: 84,
};
export const TOOL_SECTION_SIZE: SectionSize = {
  heading: 52,
  perGrid: 0,
  row: 214,
};
export const REPO_SECTION_SIZE: SectionSize = {
  heading: 68,
  perGrid: 0,
  row: 186,
};
export const STAGE_SECTION_SIZE: SectionSize = {
  heading: 90,
  perGrid: 0,
  row: 222,
};
