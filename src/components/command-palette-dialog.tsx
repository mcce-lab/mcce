import { SearchIcon } from "lucide-react";
import { CommandNodeItem } from "@/components/command-node-item";
import { CommandPageItem } from "@/components/command-page-item";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { COMMAND_PALETTE_LABEL } from "@/config/navigation";
import { useCommandPalette } from "@/hooks/use-command-palette";

interface CommandPaletteDialogProps {
  onOpenChange: (open: boolean) => void;
  open: boolean;
}

export function CommandPaletteDialog({
  onOpenChange,
  open,
}: CommandPaletteDialogProps) {
  const {
    goToFullSearch,
    goToNode,
    goToPage,
    pages,
    query,
    recent,
    results,
    setQuery,
  } = useCommandPalette(open, onOpenChange);

  return (
    <CommandDialog onOpenChange={onOpenChange} open={open}>
      <Command shouldFilter={false}>
        <CommandInput
          onValueChange={setQuery}
          placeholder={`${COMMAND_PALETTE_LABEL}...`}
          value={query}
        />
        <CommandList>
          {!(query.trim() || recent.length) && (
            <CommandEmpty>Start typing to search.</CommandEmpty>
          )}
          {/* The "More" group keeps an item mounted, so CommandEmpty never
              fires on a fruitless query and this branch has to cover it. */}
          {Boolean(query.trim()) &&
            results.length === 0 &&
            pages.length === 0 && (
              <p className="text-muted-foreground py-6 text-center text-sm">
                No pages, files, or folders match "{query}".
              </p>
            )}
          {recent.length > 0 && (
            <CommandGroup heading="Recently opened">
              {recent.map((node) => (
                <CommandNodeItem
                  key={node.id}
                  node={node}
                  onSelect={goToNode}
                />
              ))}
            </CommandGroup>
          )}
          {pages.length > 0 && (
            <CommandGroup heading="Pages">
              {pages.map((match) => (
                <CommandPageItem
                  key={match.entry.to}
                  match={match}
                  onSelect={goToPage}
                />
              ))}
            </CommandGroup>
          )}
          {results.length > 0 && (
            <CommandGroup heading="Files">
              {results.map((node) => (
                <CommandNodeItem
                  key={node.id}
                  node={node}
                  onSelect={goToNode}
                />
              ))}
            </CommandGroup>
          )}
          {query.trim() && (
            <CommandGroup heading="More">
              <CommandItem
                onSelect={goToFullSearch}
                value={`view-all-${query}`}
              >
                <SearchIcon />
                View all results for "{query}"
              </CommandItem>
            </CommandGroup>
          )}
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
