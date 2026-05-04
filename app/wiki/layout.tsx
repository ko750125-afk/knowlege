import { WikiDocsShell } from "@/components/wiki/WikiDocsShell";
import { CATEGORIES, displayCategoryTitle } from "@/lib/categories";
import { getAllTerms, getCategoryMetaMap } from "@/lib/mdx";

export default function WikiLayout({ children }: { children: React.ReactNode }) {
  const all = getAllTerms();
  const terms = all.map((t) => ({
    category: t.category,
    slug: t.slug,
    title: t.title,
  }));
  const metaMap = getCategoryMetaMap();
  const categoryTitles = Object.fromEntries(
    CATEGORIES.map((c) => [c.id, displayCategoryTitle(c.id, metaMap.get(c.id) ?? undefined)]),
  );

  return (
    <WikiDocsShell terms={terms} categoryTitles={categoryTitles}>
      {children}
    </WikiDocsShell>
  );
}
