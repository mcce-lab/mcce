import "@/styles/navigation-progress.css";
import { useIsChangingPage } from "@/hooks/use-is-changing-page";

/** A bar along the top that answers a press while the next page is on its way. */
export function NavigationProgress() {
  const isChangingPage = useIsChangingPage();

  return isChangingPage ? (
    <div aria-hidden="true" className="navigation-progress" />
  ) : null;
}
