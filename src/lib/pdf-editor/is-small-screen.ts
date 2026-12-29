import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { isEditorViewport } from "./editor-viewport";

const PHONE_USER_AGENT = /Mobi/u;

/** The server can only tell a phone by its name. A narrow window on a desktop
 * gets the editor's data as well, which costs it a little and breaks nothing.
 * A phone that turns out to have room fetches it in the browser. */
export const isSmallScreen = createIsomorphicFn()
  .server(() => PHONE_USER_AGENT.test(getRequestHeader("user-agent") ?? ""))
  .client(() => !isEditorViewport());
