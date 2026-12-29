const RENDER_ATTRIBUTE = "data-render-sections";

/**
 * Lays out every skipped section before a jump, because a smooth scroll that
 * passes sections of another height than expected stops at the wrong place. The
 * browser keeps the real heights afterwards, so only the first jump pays.
 */
export function renderDeferredSections(): void {
  const root = document.documentElement;
  root.setAttribute(RENDER_ATTRIBUTE, "");
  document.addEventListener(
    "scrollend",
    () => root.removeAttribute(RENDER_ATTRIBUTE),
    { once: true }
  );
}
