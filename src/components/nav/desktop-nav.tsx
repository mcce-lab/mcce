import "@/styles/navigation.css";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { ChevronDownIcon } from "lucide-react";
import type { CSSProperties } from "react";
import { MegaMenuPanel } from "@/components/nav/mega-menu-panel";
import { NavLabel } from "@/components/nav/nav-label";
import { NavSticker } from "@/components/nav/nav-sticker";
import { NAV_GROUPS, NAV_MENU_GAP } from "@/config/navigation";
import { useMegaMenu } from "@/hooks/use-mega-menu";

const TRIGGER_CLASSES =
  "nav-trigger group flex items-center gap-1 rounded px-1.5 py-1 font-head text-sm xl:gap-1.5 xl:px-3";

const POSITIONER_STYLE: CSSProperties & { "--menu-gap": string } = {
  "--menu-gap": `${NAV_MENU_GAP}px`,
};

const POSITIONER_CLASSES =
  "z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] before:absolute before:inset-x-0 before:bottom-full before:h-(--menu-gap) before:content-[''] data-instant:transition-none";

const POPUP_CLASSES =
  "relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded border-2 bg-popover text-popover-foreground shadow-xl outline-hidden transition-[opacity,transform,width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:scale-95 data-starting-style:opacity-0";

const CONTENT_CLASSES =
  "h-full w-max transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:opacity-0 data-starting-style:opacity-0 data-starting-style:data-[activation-direction=left]:-translate-x-1/4 data-starting-style:data-[activation-direction=right]:translate-x-1/4 data-ending-style:data-[activation-direction=left]:translate-x-1/4 data-ending-style:data-[activation-direction=right]:-translate-x-1/4";

export function DesktopNav() {
  const { activeGroupValue, handleValueChange, openValue } = useMegaMenu();

  return (
    <NavigationMenu.Root
      aria-label="Primary"
      className="hidden lg:block"
      onValueChange={handleValueChange}
      value={openValue}
    >
      <NavigationMenu.List className="relative flex items-center gap-1">
        {NAV_GROUPS.map((group) => (
          <NavigationMenu.Item key={group.value} value={group.value}>
            <NavigationMenu.Trigger
              className={TRIGGER_CLASSES}
              data-active={activeGroupValue === group.value}
            >
              <NavSticker
                className="size-6 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-rotate-12 motion-safe:group-data-popup-open:-rotate-12"
                group={group}
              />
              <NavLabel group={group} />
              <NavigationMenu.Icon className="transition-transform duration-200 data-popup-open:rotate-180">
                <ChevronDownIcon className="size-4" />
              </NavigationMenu.Icon>
            </NavigationMenu.Trigger>

            <NavigationMenu.Content className={CONTENT_CLASSES}>
              <MegaMenuPanel group={group} />
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>

      <NavigationMenu.Portal>
        <NavigationMenu.Positioner
          align="center"
          className={POSITIONER_CLASSES}
          collisionAvoidance={{ side: "none" }}
          collisionPadding={{ bottom: 12, left: 16, right: 16, top: 8 }}
          sideOffset={NAV_MENU_GAP}
          style={POSITIONER_STYLE}
        >
          <NavigationMenu.Popup className={POPUP_CLASSES}>
            <NavigationMenu.Viewport className="relative h-full w-full overflow-hidden" />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}
