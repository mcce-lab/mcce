import "@/styles/margin-pattern.css";
import { MarginColumn } from "@/components/margin-column";

import { useMarginSketches } from "@/hooks/use-margin-sketches";

export function MarginPattern() {
  const sketches = useMarginSketches();
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 hidden xl:block"
    >
      <MarginColumn side="left" sketches={sketches?.left} />
      <MarginColumn side="right" sketches={sketches?.right} />
    </div>
  );
}
