import type { ReactNode } from "react";
import { DriftingDrawing } from "@/components/marketing/drifting-drawing";

interface PageHeroDecorationProps {
  dark: ReactNode;
  light: ReactNode;
  /** Width class, since the illustrations differ in aspect ratio. */
  width: string;
}

/** The drifting illustration a hero can carry, hidden below lg where there is no room. */
export function PageHeroDecoration({
  dark,
  light,
  width,
}: PageHeroDecorationProps) {
  return (
    <>
      <DriftingDrawing className={`hidden ${width} lg:block dark:hidden`}>
        {light}
      </DriftingDrawing>
      <DriftingDrawing className={`hidden ${width} lg:dark:block`}>
        {dark}
      </DriftingDrawing>
    </>
  );
}
