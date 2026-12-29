import type { MotionValue } from "motion/react";
import { animate, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { useLoopRunning } from "@/hooks/use-loop-running";

export interface LoopingProgress {
  durationSeconds: number;
  /** Blanks the drawing so the rewind back to rest is never seen. */
  opacity: readonly number[];
  opacityTimes: readonly number[];
  /** Drives the drawing itself, 0 at rest and 1 at the finished state. */
  progress: readonly number[];
  progressTimes: readonly number[];
}

export interface LoopingProgressValues {
  opacity: MotionValue<number>;
  progress: MotionValue<number>;
}

/** Runs a drawing on its own clock rather than the reader's scroll position.
 * When motion is reduced it settles on the finished state instead of cycling,
 * and out of view it stops, then carries on from the same point. */
export function useLoopingProgress(
  loop: LoopingProgress
): LoopingProgressValues {
  const shouldReduceMotion = useReducedMotion();
  const isRunning = useLoopRunning();
  const elapsed = useRef(0);
  const progress = useMotionValue(0);
  const opacity = useMotionValue(1);

  useEffect(() => {
    if (shouldReduceMotion) {
      progress.set(1);
      opacity.set(1);
      return;
    }
    if (!isRunning) {
      return;
    }

    const options = {
      duration: loop.durationSeconds,
      ease: "easeInOut",
      repeat: Number.POSITIVE_INFINITY,
    } as const;

    const runs = [
      animate(progress, [...loop.progress], {
        ...options,
        times: [...loop.progressTimes],
      }),
      animate(opacity, [...loop.opacity], {
        ...options,
        times: [...loop.opacityTimes],
      }),
    ];

    for (const run of runs) {
      run.time = elapsed.current;
    }

    return () => {
      elapsed.current = runs[0].time;
      for (const run of runs) {
        run.stop();
      }
    };
  }, [shouldReduceMotion, isRunning, progress, opacity, loop]);

  return { opacity, progress };
}
