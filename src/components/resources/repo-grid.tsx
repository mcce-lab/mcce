import { memo } from "react";
import { RepoCard } from "@/components/resources/repo-card";
import type { RepoEntry } from "@/lib/resources/types";

interface RepoGridProps {
  repos: RepoEntry[];
}

function RepoGridList({ repos }: RepoGridProps) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {repos.map((repo) => (
        <li className="min-w-0" key={repo.id}>
          <RepoCard repo={repo} />
        </li>
      ))}
    </ul>
  );
}

/** Memoised so typing in the filters does not draw the same cards again. */
export const RepoGrid = memo(RepoGridList);
