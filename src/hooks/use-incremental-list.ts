import { useEffect, useMemo, useRef, useState } from "react";

/** Survives leaving the page, so Back returns to a list tall enough to restore the scroll position. */
let lastShown: { count: number; key: string } | undefined;

/**
 * Shows a long list a step at a time, adding more before the reader reaches the
 * end of it. `key` names what the list is showing; a new one starts over.
 */
export function useIncrementalList<T>(
  items: T[],
  key: string,
  { margin, step }: { margin: string; step: number }
) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(() =>
    lastShown?.key === key ? lastShown : { count: step, key }
  );
  const count = shown.key === key ? shown.count : step;
  const hasMore = count < items.length;
  const visible = useMemo(() => items.slice(0, count), [items, count]);

  useEffect(() => {
    lastShown = { count, key };
    const sentinel = sentinelRef.current;
    if (!(sentinel && hasMore)) {
      return;
    }
    // Observed afresh after every step, so a tall screen keeps filling.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown({ count: count + step, key });
        }
      },
      { rootMargin: margin }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [count, hasMore, key, margin, step]);

  return { hasMore, sentinelRef, visible };
}
