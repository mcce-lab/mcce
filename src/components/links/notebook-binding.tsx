export function NotebookBinding() {
  return (
    <svg
      aria-hidden="true"
      className="absolute -top-4 left-1/2 h-8 w-[round(down,88%,32px)] -translate-x-1/2"
    >
      <defs>
        <pattern
          height="32"
          id="notebook-rings"
          patternUnits="userSpaceOnUse"
          width="32"
        >
          <circle
            cx="16"
            cy="24"
            fill="#171310"
            r="6"
            stroke="#ae9b80"
            strokeWidth="1.5"
          />
          <rect
            fill="#8a8179"
            height="24"
            rx="4"
            stroke="#171310"
            strokeWidth="2"
            width="8"
            x="12"
            y="2"
          />
          <path
            d="M15 6v13"
            stroke="white"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </pattern>
      </defs>
      <rect fill="url(#notebook-rings)" height="100%" width="100%" />
    </svg>
  );
}
