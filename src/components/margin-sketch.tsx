import sketches from "@/assets/margin-sketches.svg?no-inline";
import type { MarginSketchName } from "@/config/margin-pattern";

interface MarginSketchProps {
  name: MarginSketchName;
}

export function MarginSketch({ name }: MarginSketchProps) {
  return (
    <svg
      aria-hidden="true"
      className="w-[84%] max-w-40 shrink-0 odd:-rotate-6 even:rotate-3"
      fill="none"
      fontFamily="monospace"
      fontSize="18"
      fontWeight="600"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.5"
      viewBox="0 0 160 128"
    >
      <use href={`${sketches}#${name}`} />
    </svg>
  );
}
