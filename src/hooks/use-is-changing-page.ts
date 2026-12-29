import { useRouterState } from "@tanstack/react-router";

/** True from the press of a link until its page is shown. A change of filters
 * on the same page does not count, and neither does the first load. */
export function useIsChangingPage(): boolean {
  return useRouterState({
    select: ({ isLoading, location, resolvedLocation }) =>
      isLoading &&
      resolvedLocation !== undefined &&
      location.pathname !== resolvedLocation.pathname,
  });
}
