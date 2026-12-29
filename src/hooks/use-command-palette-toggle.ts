import { useCallback, useEffect, useState } from "react";
import { useCommandPaletteHotkey } from "@/hooks/use-command-palette-hotkey";
import { useSound } from "@/hooks/use-sound";
import { clickSoftSound } from "@/lib/click-soft";

/**
 * Opens and closes the palette. Its dialog is a separate download, fetched once
 * the page is idle so that the first press still opens it at once.
 */
export function useCommandPaletteToggle(loadDialog: () => Promise<unknown>) {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [playClick] = useSound(clickSoftSound, { volume: 0.4 });

  useEffect(() => {
    // Safari has no idle callback; there the first press starts the download.
    if (!("requestIdleCallback" in window)) {
      return;
    }
    const handle = window.requestIdleCallback(() => {
      loadDialog().catch(() => {
        // Opening the palette tries again.
      });
    });
    return () => window.cancelIdleCallback(handle);
  }, [loadDialog]);

  const handleOpenChange = useCallback(
    (nextOpen: boolean) => {
      if (nextOpen) {
        playClick();
        setHasOpened(true);
      }
      setOpen(nextOpen);
    },
    [playClick]
  );
  const handleOpenClick = useCallback(
    () => handleOpenChange(true),
    [handleOpenChange]
  );

  useCommandPaletteHotkey(open, handleOpenChange);

  return { handleOpenChange, handleOpenClick, hasOpened, open };
}
