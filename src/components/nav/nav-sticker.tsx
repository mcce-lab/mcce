import stickers from "@/assets/nav-stickers.svg?no-inline";
import type { NavGroup } from "@/config/navigation";

interface NavStickerProps {
  className: string;
  group: NavGroup;
}

export function NavSticker({ group, className }: NavStickerProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill={`var(--${group.color})`}
      stroke="#171310"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="4"
      viewBox="0 0 64 64"
    >
      <use href={`${stickers}#${group.value}`} />
    </svg>
  );
}
