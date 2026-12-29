import type { ComponentType } from "react";
import { useCallback, useEffect, useState } from "react";
import { useCommandPaletteHotkey } from "@/hooks/use-command-palette-hotkey";
import { useSound } from "@/hooks/use-sound";
import { clickSoftSound } from "@/lib/click-soft";

export interface PaletteDialogProps {
  onOpenChange: (open: boolean) => void;
  open: boolean;
}

type PaletteDialog = ComponentType<PaletteDialogProps>;

/**
 * Opens and closes the palette. Its dialog is a separate download, fetched and
 * mounted closed once the page is idle so that the first press opens it at once.
 *
 * The dialog is kept in state rather than behind `lazy`, whose fallback React
 * holds on screen for a moment even when the download has already finished.
 */
export function useCommandPaletteToggle(
  loadDialog: () => Promise<PaletteDialog>
) {
  const [open, setOpen] = useState(false);
  const [Dialog, setDialog] = useState<PaletteDialog | null>(null);
  const [playClick] = useSound(clickSoftSound, { volume: 0.4 });

  const mountDialog = useCallback(async () => {
    const loaded = await loadDialog();
    setDialog(() => loaded);
  }, [loadDialog]);

  useEffect(() => {
    // Safari has no idle callback; there the first press starts the download.
    if (!("requestIdleCallback" in window)) {
      return;
    }
    const handle = window.requestIdleCallback(() => {
      mountDialog().catch(() => {
        // Opening the palette tries again.
      });
    });
    return () => window.cancelIdleCallback(handle);
  }, [mountDialog]);

  const handleOpenChange = useCallback(
    async (nextOpen: boolean) => {
      if (!nextOpen) {
        setOpen(false);
        return;
      }
      playClick();
      try {
        if (!Dialog) {
          await mountDialog();
        }
        setOpen(true);
      } catch {
        // A tab left open across a deploy asks for a file that is gone. A fresh
        // page has the new one, and offline there is nothing to go to.
        if (navigator.onLine) {
          window.location.assign("/search");
        }
      }
    },
    [Dialog, mountDialog, playClick]
  );
  const handleOpenClick = useCallback(
    () => handleOpenChange(true),
    [handleOpenChange]
  );

  useCommandPaletteHotkey(open, handleOpenChange);

  return { Dialog, handleOpenChange, handleOpenClick, open };
}
