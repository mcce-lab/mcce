export function PaperPlane() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none relative h-10 min-w-0 flex-1"
    >
      <svg
        aria-hidden="true"
        className="text-muted-foreground absolute inset-y-0 left-0 h-full w-[calc(100%-3.5rem)]"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 240 40"
      >
        <path
          d="M2 24C48 3 111 44 148 27C179 13 142 -3 133 14C124 33 182 44 238 26"
          stroke="currentColor"
          strokeDasharray="4 5"
          strokeLinecap="round"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <svg
        aria-hidden="true"
        className="absolute right-1 bottom-0 w-12 origin-center overflow-visible motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-focus-within:translate-x-1 motion-safe:group-focus-within:-translate-y-1 motion-safe:group-focus-within:-rotate-6 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:-rotate-6"
        stroke="#171310"
        strokeLinejoin="round"
        strokeWidth="2.5"
        viewBox="0 0 56 46"
      >
        <path d="M3 15 53 3 18 26Z" fill="#fffdf4" />
        <path d="M18 26 53 3 21 42Z" fill="#ff9f1c" />
        <path d="M21 42 25 29 35 33Z" fill="#dd6710" />
        <path d="M25 29 53 3 42 40Z" fill="#ffdc58" />
        <path d="m32 28 13-14" stroke="#fff7e8" strokeLinecap="round" />
      </svg>
    </span>
  );
}
