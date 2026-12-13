import "@/styles/marquee.css";
import { PauseIcon, PlayIcon } from "lucide-react";
import { MARQUEE_LABEL, MARQUEE_PAUSE, MARQUEE_PLAY } from "@/config/marquee";
import { useMarquee } from "@/hooks/use-marquee";
import { ShortcutRow } from "./marquee/shortcut-row";

export function SectionDivider() {
  const marquee = useMarquee();
  const Control = marquee.isPaused ? PlayIcon : PauseIcon;

  return (
    <nav
      aria-label={MARQUEE_LABEL}
      className="relative left-1/2 w-[100cqw] -translate-x-1/2 scroll-mt-32 overflow-clip py-[calc(1.8cqw+1rem)]"
      id="study-shortcuts"
    >
      <div className="shortcut-board relative -mx-1 flex -rotate-2 items-center gap-4 border-y-2 border-black pl-4 sm:pl-7">
        <button
          aria-label={marquee.isPaused ? MARQUEE_PLAY : MARQUEE_PAUSE}
          className="bg-primary grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-black text-black shadow-[0_0_0_2px_#fff7e8] hover:bg-white focus-visible:outline-white motion-reduce:hidden"
          onClick={marquee.handleToggle}
          type="button"
        >
          <Control aria-hidden="true" className="size-4 fill-current" />
        </button>
        <div
          className="shortcut-window [scrollbar-width:none] overflow-x-auto"
          ref={marquee.viewport}
        >
          <div className="flex w-max py-3" ref={marquee.track}>
            <ShortcutRow />
            <ShortcutRow isCopy />
          </div>
        </div>
      </div>
    </nav>
  );
}
