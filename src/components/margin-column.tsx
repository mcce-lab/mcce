import { MarginSketch } from "@/components/margin-sketch";
import type { MarginSketchName } from "@/config/margin-pattern";
import { cn } from "@/lib/utils";

interface MarginColumnProps {
  side: "left" | "right";
  sketches?: MarginSketchName[];
}

export function MarginColumn({ side, sketches }: MarginColumnProps) {
  return (
    <div
      className={cn(
        "margin-column absolute inset-y-0 w-[calc(50%_-_36rem_-_1.5rem)] overflow-clip",
        side === "left" ? "left-0" : "right-0"
      )}
    >
      <div
        className={cn(
          "margin-sketches flex-col items-center gap-[76rem]",
          side === "left" ? "pt-64" : "pt-[33rem]"
        )}
      >
        {sketches?.map((name) => (
          <MarginSketch key={name} name={name} />
        ))}
      </div>
    </div>
  );
}
