import "@/styles/course-notebook.css";
import { LinksSemesterCourses } from "@/components/links/links-semester-courses";
import { Pencil } from "@/components/pencil";
import {
  getLinksFolderStyle,
  LINKS_COURSES_HEADING,
  LINKS_COURSES_INTRO,
} from "@/config/links";
import type { SemesterFolder } from "@/lib/drive/types";
import { NotebookBinding } from "./notebook-binding";

interface LinksCoursesProps {
  folders: SemesterFolder[];
}

export function LinksCourses({ folders }: LinksCoursesProps) {
  return (
    <section
      aria-labelledby="links-courses-heading"
      className="course-notebook bg-card relative mt-4 mb-2 rounded-lg border-2 pt-7 pb-4"
    >
      <NotebookBinding />
      <div className="relative flex flex-col gap-2 px-3 pb-3 sm:px-5">
        <svg
          aria-hidden="true"
          className="absolute top-0 right-3 w-[20%] max-w-24 -rotate-12 sm:right-5"
          stroke="#171310"
          strokeLinejoin="round"
          strokeWidth="6"
          viewBox="0 0 275 56"
        >
          <g transform="translate(104 28) rotate(90)">
            <Pencil />
          </g>
        </svg>
        <h2
          className="font-head w-fit max-w-[77%] text-base leading-tight sm:text-xl"
          id="links-courses-heading"
        >
          <span className="box-decoration-clone">{LINKS_COURSES_HEADING}</span>
        </h2>
        <p className="text-muted-foreground text-sm text-pretty">
          {LINKS_COURSES_INTRO}
        </p>
      </div>

      <div className="divide-y border-y">
        {folders.map((folder, index) => (
          <LinksSemesterCourses
            color={getLinksFolderStyle(index).color}
            folder={folder}
            key={folder.id}
          />
        ))}
      </div>
    </section>
  );
}
