import Link from "next/link";

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { TermListItem } from "@/lib/types";
import { WikiIcon } from "@/components/wiki/WikiIcon";
import { cn } from "@/lib/utils";

export function TermCard({ term, className }: { term: TermListItem; className?: string }) {
  return (
    <Link href={`/wiki/${term.category}/${term.slug}`} className={cn("group block h-full", className)}>
      <Card className="h-full border-border/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
        <CardHeader className="flex flex-row items-start gap-3 space-y-0">
          <div className="mt-0.5 rounded-lg bg-muted p-2 text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary">
            <WikiIcon name={term.icon} className="size-5" />
          </div>
          <div className="min-w-0 space-y-1">
            <CardTitle className="text-base leading-snug group-hover:text-primary">
              {term.title}
            </CardTitle>
            <CardDescription className="line-clamp-2 text-sm">{term.summary}</CardDescription>
          </div>
        </CardHeader>
      </Card>
    </Link>
  );
}
