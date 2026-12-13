import "@/styles/study-stack.css";
import { RobotDefs } from "@/components/marketing/stack/robot-defs";
import { RobotHand } from "@/components/marketing/stack/robot-hand";
import { RobotHead } from "@/components/marketing/stack/robot-head";
import { useStackGaze } from "@/hooks/use-stack-gaze";

export function FolderRobot() {
  const gaze = useStackGaze<SVGSVGElement>();

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute top-6 right-[6%] w-28 -translate-y-full overflow-visible sm:w-36 lg:w-48"
      fill="none"
      ref={gaze.ref}
      stroke="#171310"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="5"
      viewBox="40 -12 465 250"
    >
      <RobotDefs />
      <use href="#stack-spark" transform="translate(60 143) rotate(-10)" />
      <use href="#stack-spark" transform="translate(466 68) scale(.8)" />
      <path d="M91 76 65 60M111 58 98 30" stroke="#ff9f1c" strokeWidth="8" />
      <clipPath id="folder-edge">
        <rect height="300" width="540" y="-62" />
      </clipPath>
      <g clipPath="url(#folder-edge)">
        <RobotHead gaze={gaze} />
      </g>
      <g transform="translate(0 -75)">
        <RobotHand />
      </g>
      <g transform="translate(546 -75) scale(-1 1)">
        <RobotHand />
      </g>
    </svg>
  );
}
