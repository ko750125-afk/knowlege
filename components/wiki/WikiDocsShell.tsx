"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CATEGORIES } from "@/lib/categories";
import { cn } from "@/lib/utils";

export type WikiNavTerm = {
  category: string;
  slug: string;
  title: string;
};

export function WikiDocsShell({
  terms,
  categoryTitles,
  children,
}: {
  terms: WikiNavTerm[];
  categoryTitles: Record<string, string>;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const parts = pathname?.split("/").filter(Boolean) ?? [];
  let currentCategory: string | undefined;
  let currentSlug: string | undefined;
  if (parts[0] === "wiki" && parts[1]) {
    currentCategory = parts[1];
    currentSlug = parts[2];
  }

  const [open, setOpen] = React.useState(false);

  const NavInner = ({ onNavigate }: { onNavigate?: () => void }) => (
    <nav className="space-y-1 p-2 pr-3">
      {CATEGORIES.map((cat) => {
        const catTerms = terms.filter((t) => t.category === cat.id);
        const label = categoryTitles[cat.id] ?? `${cat.emoji} ${cat.labelKo}`;
        return (
          <div key={cat.id} className="space-y-1">
            <Link
              href={`/wiki/${cat.id}`}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold hover:bg-muted",
                currentCategory === cat.id && !currentSlug && "bg-muted",
                currentCategory === cat.id && currentSlug && "bg-muted/60",
              )}
            >
              <span className="truncate">{label}</span>
            </Link>
            <ul className="ml-1 space-y-0.5 border-l border-border/60 pl-2">
              {catTerms.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/wiki/${cat.id}/${t.slug}`}
                    onClick={onNavigate}
                    className={cn(
                      "block truncate rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-muted hover:text-foreground",
                      currentCategory === cat.id &&
                        currentSlug === t.slug &&
                        "bg-primary/10 font-medium text-foreground",
                    )}
                  >
                    {t.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Separator className="my-2 opacity-50" />
          </div>
        );
      })}
    </nav>
  );

  return (
    <div className="mx-auto flex w-full max-w-[1600px] gap-6 px-4 pb-16 pt-6 md:px-6">
      <aside className="hidden w-64 shrink-0 md:block">
        <div className="sticky top-16 max-h-[calc(100vh-5rem)] rounded-xl border border-border bg-card/40">
          <div className="border-b border-border/60 px-3 py-2">
            <Link
              href="/"
              className="text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              ← 메인으로 돌아가기
            </Link>
          </div>
          <ScrollArea className="h-[calc(100vh-8rem)]">
            <NavInner />
          </ScrollArea>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="mb-4 flex items-center justify-between gap-2 md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button variant="outline" size="sm" className="gap-2">
                  <Menu className="size-4" />
                  메뉴
                </Button>
              }
            />
            <SheetContent side="left" className="w-[min(100%,20rem)] p-0">
              <SheetHeader className="border-b border-border p-4 text-left">
                <SheetTitle className="text-base">위키 목차</SheetTitle>
                <Link
                  href="/"
                  className="text-xs font-medium text-muted-foreground hover:text-foreground"
                  onClick={() => setOpen(false)}
                >
                  ← 메인으로 돌아가기
                </Link>
              </SheetHeader>
              <ScrollArea className="h-[calc(100vh-6rem)]">
                <NavInner onNavigate={() => setOpen(false)} />
              </ScrollArea>
            </SheetContent>
          </Sheet>
        </div>
        {children}
      </div>
    </div>
  );
}
