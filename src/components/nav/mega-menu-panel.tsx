import { m } from "motion/react";
import { MegaMenuCard } from "@/components/nav/mega-menu-card";
import { NavSticker } from "@/components/nav/nav-sticker";
import { NAV_CARD_GROUP_VARIANTS, NAV_CARD_VARIANTS } from "@/config/motion";
import type { NavGroup } from "@/config/navigation";
import { MEGA_MENU_TWO_COLUMN_THRESHOLD } from "@/config/navigation";
import { cn } from "@/lib/utils";

interface MegaMenuPanelProps {
  group: NavGroup;
}

export function MegaMenuPanel({ group }: MegaMenuPanelProps) {
  const isWide = group.entries.length > MEGA_MENU_TWO_COLUMN_THRESHOLD;

  return (
    <div className="flex gap-5">
      <div className="nav-summary flex w-48 shrink-0 flex-col gap-2 border-r-2 p-4">
        <NavSticker className="size-14 -rotate-6" group={group} />
        <h2 className="font-head text-xl">{group.label}</h2>
        <p className="text-muted-foreground text-xs leading-snug">
          {group.tagline}
        </p>
        <span className="font-head text-muted-foreground mt-auto text-xs">
          {group.entries.length} links
        </span>
      </div>

      <m.ul
        animate="visible"
        className={cn(
          "grid max-h-[calc(100dvh-6rem)] flex-1 gap-1 overflow-y-auto overscroll-contain py-4 pr-4 pl-1",
          isWide ? "w-[35rem] grid-cols-2" : "w-76 grid-cols-1"
        )}
        initial="hidden"
        variants={NAV_CARD_GROUP_VARIANTS}
      >
        {group.entries.map((entry) => (
          <m.li key={entry.label} variants={NAV_CARD_VARIANTS}>
            <MegaMenuCard color={group.color} entry={entry} />
          </m.li>
        ))}
      </m.ul>
    </div>
  );
}
