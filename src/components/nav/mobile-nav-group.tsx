import { ChevronDownIcon } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useCallback } from "react";
import { MobileNavRow } from "@/components/nav/mobile-nav-row";
import { NavLabel } from "@/components/nav/nav-label";
import { NavSticker } from "@/components/nav/nav-sticker";
import {
  NAV_GROUP_EXIT_MS,
  NAV_GROUP_TRANSITION,
  NAV_SHEET_GROUP_VARIANTS,
  NAV_SHEET_ROW_VARIANTS,
} from "@/config/motion";
import type { NavGroup } from "@/config/navigation";
import { useDelayedUnmount } from "@/hooks/use-delayed-unmount";
import { cn } from "@/lib/utils";

interface MobileNavGroupProps {
  group: NavGroup;
  isActive: boolean;
  isExpanded: boolean;
  onNavigate: () => void;
  onToggle: (value: string) => void;
}

export function MobileNavGroup({
  group,
  isActive,
  isExpanded,
  onNavigate,
  onToggle,
}: MobileNavGroupProps) {
  const shouldReduceMotion = useReducedMotion();
  const shouldRenderPanel = useDelayedUnmount(isExpanded, NAV_GROUP_EXIT_MS);
  const panelId = `mobile-nav-group-${group.value}`;

  const handleToggle = useCallback(
    () => onToggle(group.value),
    [group.value, onToggle]
  );

  return (
    <li className="border-b-2">
      <button
        aria-controls={panelId}
        aria-expanded={isExpanded}
        className="nav-trigger group flex w-full items-center gap-3 py-4 text-left"
        data-active={isActive}
        onClick={handleToggle}
        type="button"
      >
        <NavSticker
          className="size-10 shrink-0 motion-safe:transition-transform motion-safe:group-aria-expanded:-rotate-6"
          group={group}
        />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="font-head flex items-center gap-2 text-xl">
            <NavLabel group={group} />
            {isActive ? (
              <span className="bg-primary font-head text-primary-foreground rounded border-2 px-1.5 py-0.5 text-[0.625rem] uppercase">
                Here
              </span>
            ) : null}
          </span>
          <span className="text-muted-foreground truncate text-xs">
            {group.entries.length} links
          </span>
        </span>
        <ChevronDownIcon
          className={cn(
            "size-5 shrink-0 transition-transform duration-300",
            isExpanded && "rotate-180"
          )}
        />
      </button>

      {/* initial={false}: the group holding the current page starts open, and
       * animating that open as the menu itself wipes in reads as two competing
       * moves. Later toggles still animate. */}
      {shouldRenderPanel ? (
        <AnimatePresence initial={false}>
          {isExpanded ? (
            <m.div
              animate={{ height: "auto", opacity: 1 }}
              className="overflow-hidden"
              exit={{ height: 0, opacity: 0 }}
              id={panelId}
              initial={{ height: 0, opacity: 0 }}
              key={panelId}
              transition={
                shouldReduceMotion ? { duration: 0 } : NAV_GROUP_TRANSITION
              }
            >
              <m.ul
                animate="visible"
                className="flex flex-col gap-0.5 pb-4"
                initial={shouldReduceMotion ? "visible" : "hidden"}
                variants={NAV_SHEET_GROUP_VARIANTS}
              >
                {group.entries.map((entry) => (
                  <m.li key={entry.label} variants={NAV_SHEET_ROW_VARIANTS}>
                    <MobileNavRow
                      color={group.color}
                      entry={entry}
                      onNavigate={onNavigate}
                    />
                  </m.li>
                ))}
              </m.ul>
            </m.div>
          ) : null}
        </AnimatePresence>
      ) : null}
    </li>
  );
}
