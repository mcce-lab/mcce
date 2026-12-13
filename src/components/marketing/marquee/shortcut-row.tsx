import { MARQUEE_ITEMS } from "@/config/marquee";
import { Shortcut } from "./shortcut";

interface ShortcutRowProps {
  isCopy?: boolean;
}

export function ShortcutRow({ isCopy = false }: ShortcutRowProps) {
  return (
    <ul aria-hidden={isCopy} className="flex shrink-0 items-center">
      {MARQUEE_ITEMS.map((item) => (
        <Shortcut isCopy={isCopy} item={item} key={item.to} />
      ))}
    </ul>
  );
}
