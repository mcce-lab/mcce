import { SearchIcon } from "lucide-react";
import { lazy, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { COMMAND_PALETTE_LABEL } from "@/config/navigation";
import { useCommandPaletteToggle } from "@/hooks/use-command-palette-toggle";

const loadDialog = () => import("@/components/command-palette-dialog");

const LazyDialog = lazy(async () => ({
  default: (await loadDialog()).CommandPaletteDialog,
}));

export function CommandPalette() {
  const { handleOpenChange, handleOpenClick, hasOpened, open } =
    useCommandPaletteToggle(loadDialog);

  return (
    <>
      <Button
        aria-label={COMMAND_PALETTE_LABEL}
        className="size-8 p-0 lg:size-auto lg:h-8 lg:px-3"
        onClick={handleOpenClick}
        size="sm"
        variant="outline"
      >
        <SearchIcon data-icon="inline-start" />
        <span className="hidden lg:inline">Search</span>
        <kbd className="bg-muted hidden rounded border-2 px-1 font-sans text-xs lg:inline">
          ⌘K
        </kbd>
      </Button>
      {hasOpened ? (
        <Suspense>
          <LazyDialog onOpenChange={handleOpenChange} open={open} />
        </Suspense>
      ) : null}
    </>
  );
}
