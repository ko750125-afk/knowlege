"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { TermListItem } from "@/lib/types";

export function SearchCommand({ terms }: { terms: Pick<TermListItem, "title" | "slug" | "category" | "summary">[] }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  return (
    <>
      <Button
        variant="outline"
        className="relative h-9 w-full justify-start rounded-[0.5rem] bg-muted/50 text-sm font-normal text-muted-foreground shadow-none sm:pr-12 md:w-40 lg:w-64"
        onClick={() => setOpen(true)}
      >
        <span className="hidden lg:inline-flex">?? ??...</span>
        <span className="inline-flex lg:hidden">??...</span>
        <kbd className="pointer-events-none absolute right-[0.3rem] top-[0.3rem] hidden h-6 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
          <span className="text-xs">?</span>K
        </kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="?? ?? ?? ??..." />
        <CommandList>
          <CommandEmpty>?? ??? ????.</CommandEmpty>
          <CommandGroup heading="?? ??">
            {terms.map((term) => (
              <CommandItem
                key={term.slug}
                value={`${term.title} ${term.summary}`}
                onSelect={() => {
                  runCommand(() => router.push(`/wiki/${term.category}/${term.slug}`));
                }}
              >
                <div className="flex flex-col gap-1">
                  <span className="font-medium">{term.title}</span>
                  <span className="text-xs text-muted-foreground truncate">{term.summary}</span>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
