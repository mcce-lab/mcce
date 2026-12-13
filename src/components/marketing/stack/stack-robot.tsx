import { useStackGaze } from "@/hooks/use-stack-gaze";
import { RobotBody } from "./robot-body";
import { RobotDefs } from "./robot-defs";
import { RobotHead } from "./robot-head";
import { RobotPencil } from "./robot-pencil";

interface StackRobotProps {
  course: string;
  onNext: () => void;
}
export function StackRobot({ course, onNext }: StackRobotProps) {
  const gaze = useStackGaze();
  return (
    <button
      aria-label="Show the next stack of courses"
      className="focus-visible:outline-primary absolute top-[10%] left-[20%] z-10 h-[31%] w-[53%] cursor-pointer rounded-[10cqw] outline-offset-4 focus-visible:outline-4 active:scale-[.98]"
      onClick={onNext}
      ref={gaze.ref}
      type="button"
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full overflow-visible"
        fill="none"
        stroke="#171310"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="5"
        viewBox="120 57.5 318 178.25"
      >
        <RobotDefs />
        <g className="pointer-events-none">
          <use href="#stack-spark" transform="translate(60 197) rotate(-8)" />
          <use href="#stack-spark" transform="translate(89 229) scale(.55)" />
          <use href="#stack-spark" transform="translate(433 46) scale(.85)" />
          <path
            d="M82 102 53 86M96 85 82 58M76 122 53 120"
            stroke="#ff9f1c"
            strokeWidth="8"
          />
          <path
            d="M526 250l24 6m-33 11 16 17"
            stroke="#ff9f1c"
            strokeWidth="7"
          />
        </g>
        <RobotBody />
        <g className="stack-tap" key={course}>
          <RobotPencil angle={gaze.pencil} />
        </g>
        <RobotHead gaze={gaze} key={`head-${course}`} />
      </svg>
    </button>
  );
}
