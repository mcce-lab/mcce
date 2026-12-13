import type { MotionValue } from "motion/react";
import { m } from "motion/react";
import { Pencil } from "@/components/pencil";

interface RobotPencilProps {
  angle: MotionValue<number>;
}
export function RobotPencil({ angle }: RobotPencilProps) {
  return (
    <m.g style={{ rotate: angle, transformOrigin: "464px 245px" }}>
      <g transform="translate(463 241) rotate(21)">
        <Pencil />
      </g>
      <path
        d="M415 220Q424 198 451 209L477 222L460 269L423 261Q402 251 415 220Z"
        fill="#ff9f1c"
      />
      <g transform="rotate(20 468 240)">
        <rect fill="#ffe3a4" height="23" rx="11" width="47" x="446" y="207" />
        <rect fill="#ffe3a4" height="23" rx="11" width="49" x="449" y="229" />
        <rect fill="#ffc769" height="21" rx="10" width="44" x="447" y="251" />
        <rect fill="#ffdc58" height="37" rx="12" width="26" x="422" y="219" />
      </g>
    </m.g>
  );
}
