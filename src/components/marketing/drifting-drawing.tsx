import { useInView } from "motion/react";
import type { ReactNode } from "react";
import { useRef } from "react";
import { HERO_DECORATION_POSITION } from "@/config/page-hero";
import { LoopRunningContext } from "@/hooks/use-loop-running";
import { cn } from "@/lib/utils";

interface DriftingDrawingProps {
  children: ReactNode;
  className: string;
}

/** The slow wander every hero illustration shares, so they read as one family.
 * It rests, along with the drawing inside, while scrolled out of view. */
export function DriftingDrawing({ children, className }: DriftingDrawingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { initial: true });

  return (
    <div
      className={cn(
        "hero-drift",
        HERO_DECORATION_POSITION,
        className,
        !isInView && "loops-paused"
      )}
      ref={ref}
    >
      <LoopRunningContext value={isInView}>{children}</LoopRunningContext>
    </div>
  );
}
