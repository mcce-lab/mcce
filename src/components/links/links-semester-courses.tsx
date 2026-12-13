import { Link } from "@tanstack/react-router";
import { ChevronDownIcon } from "lucide-react";
import { formatCount } from "@/lib/drive/format";
import { formatSemesterFolderLabel } from "@/lib/drive/semester-folders";
import type { SemesterFolder } from "@/lib/drive/types";

interface LinksSemesterCoursesProps {
  color: string;
  folder: SemesterFolder;
}

export function LinksSemesterCourses({
  color,
  folder,
}: LinksSemesterCoursesProps) {
  return (
    <details className="group">
      <summary className="hover:bg-accent/50 relative flex min-h-12 cursor-pointer list-none items-center gap-2 px-3 py-2 text-sm font-medium sm:px-5 [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="notebook-tab absolute rounded-l-sm border-2 border-black"
          style={{ backgroundColor: `var(--${color})` }}
        />
        <span className="min-w-0 flex-1">
          {formatSemesterFolderLabel(folder)}
        </span>
        <span className="text-muted-foreground shrink-0 text-xs">
          {formatCount(folder.courses.length, "course")}
        </span>
        <ChevronDownIcon className="size-4 shrink-0 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" />
      </summary>

      <ul className="flex flex-col gap-0.5 border-t border-dashed p-1.5 sm:px-3">
        {folder.courses.map((course) => (
          <li key={course.code}>
            <Link
              className="hover:bg-accent flex min-h-9 flex-wrap items-baseline gap-x-2 rounded px-1.5 py-1.5 text-sm leading-tight transition-colors duration-200"
              params={{ code: course.code }}
              to="/course/$code"
            >
              <span className="font-head text-xs">{course.code}</span>
              <span className="text-muted-foreground">{course.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
