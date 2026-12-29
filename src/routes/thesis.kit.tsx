import { createFileRoute } from "@tanstack/react-router";
import { ThesisKitPage } from "@/components/thesis-kit/thesis-kit-page";
import { buildThesisKitHead } from "@/lib/seo/thesis-head";

export const Route = createFileRoute("/thesis/kit")({
  component: ThesisKitRoute,
  head: buildThesisKitHead,
  loader: async () => (await import("@/lib/thesis-kit/read")).readThesisKit(),
});

function ThesisKitRoute() {
  return <ThesisKitPage kit={Route.useLoaderData()} />;
}
