import { useEffect, useState } from "react";
import { MARGIN_PAIR_KEY } from "@/config/margin-pattern";
import { shuffleMarginSketches } from "@/lib/shuffle-margin-sketches";

function nextSketches() {
  try {
    const previous = sessionStorage.getItem(MARGIN_PAIR_KEY)?.split(",") ?? [];
    const sketches = shuffleMarginSketches(previous);
    sessionStorage.setItem(
      MARGIN_PAIR_KEY,
      [sketches.left[0], sketches.right[0]].join(",")
    );
    return sketches;
  } catch {
    return shuffleMarginSketches([]);
  }
}

type Sketches = ReturnType<typeof shuffleMarginSketches>;

// The standalone links page and the shared shell can mount during the same navigation.
let currentPage: { path: string; sketches: Sketches } | undefined;

export function useMarginSketches() {
  const [sketches, setSketches] = useState<Sketches | null>(null);
  useEffect(() => {
    const path = window.location.pathname;
    if (currentPage?.path !== path) {
      currentPage = { path, sketches: nextSketches() };
    }
    setSketches(currentPage.sketches);
  }, []);
  return sketches;
}
