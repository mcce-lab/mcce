import { NodeGrid } from "@/components/drive/node-grid";
import { RECENT_GROUP_SIZE } from "@/config/deferred-section";
import type { RecentCourseGroup as RecentCourseGroupData } from "@/lib/drive/types";
import { estimateSectionSize } from "@/lib/estimate-section-size";

interface RecentCourseGroupProps {
  group: RecentCourseGroupData;
}

export function RecentCourseGroup({ group }: RecentCourseGroupProps) {
  return (
    <div
      className="deferred-section flex flex-col gap-3"
      style={estimateSectionSize([group.items.length], RECENT_GROUP_SIZE)}
    >
      <div className="flex items-baseline gap-2">
        <h3 className="text-sm font-medium">{group.code}</h3>
        {group.name ? (
          <span className="text-muted-foreground truncate text-xs">
            {group.name}
          </span>
        ) : null}
      </div>

      <NodeGrid nodes={group.items} />
    </div>
  );
}
