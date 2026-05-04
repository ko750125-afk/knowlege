import Link from "next/link";

import { getTermBySlugGlobal } from "@/lib/mdx";
import type { TermListItem } from "@/lib/types";

export function RelatedTerms({
  current,
  relatedSlugs,
}: {
  current: TermListItem;
  relatedSlugs?: string[];
}) {
  if (!relatedSlugs?.length) return null;

  const items = relatedSlugs
    .map((slug) => getTermBySlugGlobal(slug))
    .filter((t): t is TermListItem => Boolean(t))
    .filter((t) => !(t.category === current.category && t.slug === current.slug));

  const unique = items.filter((t, i, arr) => arr.findIndex((x) => x.slug === t.slug) === i);

  if (!unique.length) return null;

  return (
    <div className="rounded-xl border border-border bg-card/50 p-4">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        ?¨ê»˜ ë³´ë©´ ì¢‹ì? ?©ì–´
      </p>
      <ul className="space-y-2 text-sm">
        {unique.map((t) => (
          <li key={`${t.category}-${t.slug}`}>
            <Link
              href={`/wiki/${t.category}/${t.slug}`}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              {t.title}
            </Link>
            <span className="ml-2 text-muted-foreground line-clamp-1">{t.summary}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
