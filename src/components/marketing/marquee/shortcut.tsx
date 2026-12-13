import { Link } from "@tanstack/react-router";
import type { MARQUEE_ITEMS } from "@/config/marquee";

interface ShortcutProps {
  isCopy: boolean;
  item: (typeof MARQUEE_ITEMS)[number];
}

export function Shortcut({ item, isCopy }: ShortcutProps) {
  const { color, hint, icon: Icon, label, to } = item;
  return (
    <li
      className="flex items-center gap-5 pr-5"
      style={{ color: `var(--${color})` }}
    >
      <Link
        className="group flex min-h-14 items-center gap-3 rounded px-1 whitespace-nowrap focus-visible:outline-current"
        preload={false}
        tabIndex={isCopy ? -1 : undefined}
        to={to}
      >
        <span className="shortcut-chip relative grid size-8 place-items-center rounded bg-current group-hover:scale-110 group-hover:-rotate-6 motion-safe:transition-transform">
          <Icon
            aria-hidden="true"
            className="size-5 text-black"
            strokeWidth={2.25}
          />
        </span>
        <span className="flex flex-col">
          <span className="font-head text-sm text-[#fff7e8] group-hover:underline group-hover:underline-offset-4 sm:text-base">
            {label}
          </span>
          <span className="text-xs font-medium text-[#d6cfc4] sm:text-sm">
            {hint}
          </span>
        </span>
      </Link>
      <svg
        aria-hidden="true"
        className="w-12 sm:w-16"
        fill="none"
        viewBox="0 0 64 28"
      >
        <path d="M4 19H23L35 7H60" stroke="currentColor" strokeWidth="2" />
        <path
          d="M6 12H19L28 3M36 25L45 16H58"
          opacity=".45"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle className="shortcut-signal" fill="white" r="3" />
        <g fill="#191715" stroke="currentColor" strokeWidth="2">
          <circle cx="4" cy="19" r="3" />
          <circle cx="60" cy="7" r="3" />
        </g>
      </svg>
    </li>
  );
}
