/** On their own so the menus and page heads can use them without loading the guide's text. */
export const THESIS_GUIDE_PATH = "/thesis";
export const THESIS_RESOURCES_PATH = "/thesis/resources";
export const THESIS_KIT_PATH = "/thesis/kit";

export type ThesisSectionPath =
  | typeof THESIS_GUIDE_PATH
  | typeof THESIS_RESOURCES_PATH
  | typeof THESIS_KIT_PATH;
