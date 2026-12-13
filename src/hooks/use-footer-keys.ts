import type { MouseEvent } from "react";
import { useEffect, useState } from "react";
import { CAP_DURATION_MS, FOOTER_KEYS } from "@/config/footer-keys";
import { playFooterNote } from "@/lib/play-footer-note";

export function useFooterKeys() {
  const [progress, setProgress] = useState(0);
  const [press, setPress] = useState({ index: -1, count: 0 });
  const isComplete = progress === FOOTER_KEYS.length;

  useEffect(() => {
    if (!isComplete) {
      return;
    }
    const timer = window.setTimeout(() => setProgress(0), CAP_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [isComplete]);

  function handlePlay(event: MouseEvent<HTMLButtonElement>) {
    const index = Number(event.currentTarget.value);
    const next = index === 0 || index === progress ? index + 1 : 0;
    setPress((previous) => ({ index, count: previous.count + 1 }));
    setProgress(next);
    playFooterNote(index, next === FOOTER_KEYS.length).catch(() => {
      // A blocked audio context should leave the visual sequence playable.
    });
  }

  return {
    progress,
    press,
    isComplete,
    handlePlay,
    waveColor: FOOTER_KEYS[press.index]?.color,
  };
}
