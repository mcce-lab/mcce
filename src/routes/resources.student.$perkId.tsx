import { createFileRoute } from "@tanstack/react-router";
import { StudentPerkDetailPage } from "@/components/resources/student/student-perk-detail-page";
import { StudentPerkNotFound } from "@/components/resources/student/student-perk-not-found";
import { buildStudentPerkHead } from "@/lib/seo/student-perks-head";
import type { StudentPerkId } from "@/lib/student-perks/types";

export const Route = createFileRoute("/resources/student/$perkId")({
  component: StudentPerkRoute,
  // `loader` must precede `head`: otherwise the loader data type is not yet
  // known when `head` is checked, and useLoaderData degrades to undefined.
  loader: async ({ params }) => {
    const { STUDENT_PERK_BY_ID } = await import(
      "@/config/resources/student-perks"
    );
    return STUDENT_PERK_BY_ID.get(params.perkId as StudentPerkId) ?? null;
  },
  head: ({ loaderData, params }) =>
    buildStudentPerkHead(loaderData ?? undefined, params.perkId),
});

function StudentPerkRoute() {
  const { perkId } = Route.useParams();
  const perk = Route.useLoaderData();

  if (!perk) {
    return <StudentPerkNotFound perkId={perkId} />;
  }

  return <StudentPerkDetailPage perk={perk} />;
}
