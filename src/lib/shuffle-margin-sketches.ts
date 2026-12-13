import type { MarginSketchName } from "@/config/margin-pattern";
import { MARGIN_SKETCHES } from "@/config/margin-pattern";

export function shuffleMarginSketches(previousPair: readonly string[]) {
  const remaining = [...MARGIN_SKETCHES];
  const left: MarginSketchName[] = [];
  const right: MarginSketchName[] = [];

  function draw(excluded: readonly string[]) {
    const candidates = remaining.filter((name) => !excluded.includes(name));
    const pool = candidates.length ? candidates : remaining;
    const sketch = pool[Math.floor(Math.random() * pool.length)];
    remaining.splice(remaining.indexOf(sketch), 1);
    return sketch;
  }

  while (remaining.length) {
    const excluded = left.length ? [] : previousPair;
    left.push(draw(excluded));
    if (remaining.length) {
      right.push(draw(excluded));
    }
  }
  return { left, right };
}
