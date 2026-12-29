import { useQuery } from "@tanstack/react-query";
import { driveIndexQueryOptions } from "@/lib/drive/queries";
import type { DriveNode } from "@/lib/drive/types";

/**
 * Every indexed node, or undefined until the browser has it. The index is a
 * cached build asset, so pages that need all of it read that file rather than
 * carrying a second copy in their HTML. A failed load goes to the route's error
 * page.
 */
export function useDriveIndex(): DriveNode[] | undefined {
  const { data } = useQuery({ ...driveIndexQueryOptions, throwOnError: true });
  return data?.nodes;
}
