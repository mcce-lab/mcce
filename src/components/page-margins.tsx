import { useRouterState } from "@tanstack/react-router";
import { MarginPattern } from "@/components/margin-pattern";
import { PageRails } from "@/components/page-rails";

export function PageMargins() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  return (
    <>
      <MarginPattern key={pathname} />
      <PageRails />
    </>
  );
}
