import Link from "next/link";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { CategoryConfig } from "@/lib/categories";
import { cn } from "@/lib/utils";

export function CategoryCard({
  category,
  termCount,
}: {
  category: CategoryConfig;
  termCount: number;
}) {
  return (
    <Link href={`/wiki/${category.id}`} className="group block h-full">
      <Card
        className={cn(
          "h-full overflow-hidden border-border bg-gradient-to-br transition-all duration-300",
          "hover:-translate-y-1 hover:shadow-lg hover:ring-2",
          category.accentRing,
          category.gradient,
        )}
      >
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-2">
            <span className="text-3xl" aria-hidden>
              {category.emoji}
            </span>
            <span className="rounded-full bg-muted/80 px-2 py-0.5 text-xs font-medium text-muted-foreground">
              {termCount}Í∞??©Ïñ¥
            </span>
          </div>
          <CardTitle className="text-lg leading-snug group-hover:text-primary">
            {category.labelKo}
          </CardTitle>
          <CardDescription className="font-mono text-xs uppercase tracking-wide">
            {category.labelEn}
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Ïπ¥ÌÖåÍ≥†Î¶¨Î°??¥Îèô???©Ïñ¥ Ïπ¥ÎìúÎ•??ºÏ≥ê Î≥¥ÏÑ∏??
        </CardContent>
      </Card>
    </Link>
  );
}
