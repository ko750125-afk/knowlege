import Link from "next/link";

import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Button } from "@/components/ui/button";
import { SearchCommand } from "@/components/wiki/SearchCommand";
import { getAllTerms } from "@/lib/mdx";

export function Header() {
  const terms = getAllTerms().map((t) => ({
    title: t.title,
    slug: t.slug,
    category: t.category,
    summary: t.summary,
  }));

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-4 px-4 md:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <Link href="/" className="truncate font-semibold tracking-tight">
            <span className="text-foreground">바이브 코딩 위키</span>
            <span className="ml-2 hidden text-muted-foreground text-sm font-normal sm:inline">
              마스터 맵
            </span>
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <SearchCommand terms={terms} />
          </div>
          <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
            <Link href="/wiki/4-ai-native">AI 코딩부터</Link>
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
