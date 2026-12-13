import { Music2Icon } from "lucide-react";
import type { MouseEventHandler } from "react";
import type { FOOTER_KEYS } from "@/config/footer-keys";
import { FooterCap } from "./footer-cap";

interface FooterKeyProps {
  hasCap: boolean;
  index: number;
  isLit: boolean;
  item: (typeof FOOTER_KEYS)[number];
  onPlay: MouseEventHandler<HTMLButtonElement>;
  pressCount: number;
}

export function FooterKey({
  index,
  isLit,
  hasCap,
  item,
  onPlay,
  pressCount,
}: FooterKeyProps) {
  const color = `var(--${item.color})`;
  return (
    <div className="relative" style={{ color }}>
      {hasCap ? <FooterCap /> : null}
      {pressCount > 0 ? (
        <Music2Icon
          aria-hidden="true"
          className="footer-note pointer-events-none absolute top-0 left-1/2 size-5 fill-current"
          key={pressCount}
        />
      ) : null}
      <button
        aria-label={`${item.letter}, play ${item.note}`}
        className="footer-key font-head relative grid aspect-square w-full place-items-center rounded-lg text-3xl text-black select-none sm:text-5xl"
        onClick={onPlay}
        style={{ backgroundColor: color }}
        type="button"
        value={index}
      >
        {item.letter}
      </button>
      <span
        aria-hidden="true"
        className="footer-light absolute top-[calc(100%+1.25rem)] left-1/2 h-1.5 w-4 -translate-x-1/2 rounded-full"
        data-lit={isLit}
      />
    </div>
  );
}
