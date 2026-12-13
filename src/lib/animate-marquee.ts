import { MARQUEE_COPIES, MARQUEE_SPEED_PX_PER_SECOND } from "@/config/marquee";

export function animateMarquee(frame: HTMLElement, strip: HTMLElement) {
  let loop: Animation | undefined;

  function getProgress() {
    return loop?.effect?.getComputedTiming().progress;
  }

  const observer = new ResizeObserver(() => {
    const width = strip.offsetWidth / MARQUEE_COPIES;
    if (!width) {
      return;
    }
    const progress = getProgress() ?? (frame.scrollLeft % width) / width;
    loop?.cancel();
    const duration = (width / MARQUEE_SPEED_PX_PER_SECOND) * 1000;
    loop = strip.animate(
      [
        { transform: "translate3d(0,0,0)" },
        { transform: `translate3d(-${100 / MARQUEE_COPIES}%,0,0)` },
      ],
      { duration, iterations: Number.POSITIVE_INFINITY }
    );
    loop.currentTime = progress * duration;
    frame.scrollLeft = 0;
    if (
      frame.matches(":hover") &&
      window.matchMedia("(hover: hover)").matches
    ) {
      loop.pause();
    }
  });
  observer.observe(strip);

  return {
    pause: () => loop?.pause(),
    play: () => loop?.play(),
    stop() {
      observer.disconnect();
      // Transfer the visible offset to native scrolling before a swipe or keyboard focus.
      const progress = getProgress();
      loop?.cancel();
      if (typeof progress === "number") {
        frame.scrollLeft = (progress * strip.offsetWidth) / MARQUEE_COPIES;
      }
    },
  };
}
