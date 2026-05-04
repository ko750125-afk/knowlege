import type { TermListItem } from "@/lib/types";
import { WikiIcon } from "@/components/wiki/WikiIcon";
import { Separator } from "@/components/ui/separator";

export function TermHeader({ term }: { term: TermListItem }) {
  return (
    <header className="mb-8 space-y-4">
      <div className="flex flex-wrap items-start gap-4">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-muted text-2xl">
          <WikiIcon name={term.icon} className="size-8 text-foreground" />
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{term.title}</h1>
          <p className="text-lg text-muted-foreground">{term.summary}</p>
          <p className="rounded-lg border border-violet-500/30 bg-violet-500/5 px-3 py-2 text-sm font-medium text-violet-900 dark:text-violet-100">
            ??ì¤??”ê¸°: {term.mnemonic}
          </p>
        </div>
      </div>
      <Separator />
    </header>
  );
}
