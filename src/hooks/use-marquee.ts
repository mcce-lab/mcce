import { useReducedMotion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { animateMarquee } from "@/lib/animate-marquee";

export function useMarquee() {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [isPaused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const isManual = isPaused || reduced;

  useLayoutEffect(() => {
    const strip = track.current;
    const frame = viewport.current;
    if (!(strip && frame) || isManual) {
      return;
    }

    const loop = animateMarquee(frame, strip);
    const controller = new AbortController();
    const { signal } = controller;
    frame.addEventListener("mouseenter", loop.pause, { signal });
    frame.addEventListener("mouseleave", loop.play, { signal });
    frame.addEventListener("touchstart", () => setPaused(true), {
      passive: true,
      signal,
    });
    frame.addEventListener(
      "wheel",
      (event) => {
        if (event.deltaX || event.shiftKey) {
          setPaused(true);
        }
      },
      { passive: true, signal }
    );
    frame.addEventListener(
      "focusin",
      ({ target }) => {
        if (target instanceof HTMLElement && target.matches(":focus-visible")) {
          setPaused(true);
          requestAnimationFrame(() =>
            target.scrollIntoView({ block: "nearest", inline: "nearest" })
          );
        }
      },
      { signal }
    );

    return () => {
      controller.abort();
      loop.stop();
    };
  }, [isManual]);

  return {
    viewport,
    track,
    isPaused,
    handleToggle: () => setPaused(!isPaused),
  };
}
