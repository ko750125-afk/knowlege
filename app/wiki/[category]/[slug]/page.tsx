import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { RelatedTerms } from "@/components/wiki/RelatedTerms";
import { TableOfContents } from "@/components/wiki/TableOfContents";
import { TermHeader } from "@/components/wiki/TermHeader";
import { getCategoryConfig, isCategoryId } from "@/lib/categories";
import { getAllTerms, loadTermPage } from "@/lib/mdx";

type Props = { params: { category: string; slug: string } };

export async function generateStaticParams() {
  return getAllTerms().map((t) => ({
    category: t.category,
    slug: t.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = params;
  const term = getAllTerms().find((t) => t.category === category && t.slug === slug);
  if (!term) return { title: "용어" };
  return {
    title: term.title,
    description: term.summary,
  };
}

export default async function TermPage({ params }: Props) {
  const { category, slug } = params;
  if (!isCategoryId(category)) notFound();

  const loaded = await loadTermPage(category, slug);
  if (!loaded) notFound();

  const { term, mdxContent } = loaded;
  const cat = getCategoryConfig(category);

  return (
    <div className="space-y-6">
      <nav className="text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          홈
        </Link>
        <span className="mx-2">/</span>
        <Link href={`/wiki/${category}`} className="hover:text-foreground">
          {cat?.emoji} {cat?.labelKo ?? category}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{term.title}</span>
      </nav>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_260px]">
        <div className="min-w-0">
          <TermHeader term={term} />
          <article
            data-wiki-article
            className="wiki-prose prose prose-neutral max-w-none dark:prose-invert prose-headings:scroll-mt-24 prose-pre:bg-transparent prose-pre:p-0"
          >
            {mdxContent}
          </article>
          <div className="mt-10 space-y-6 lg:hidden">
            <TableOfContents />
            <RelatedTerms current={term} relatedSlugs={term.relatedSlugs} />
          </div>
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-8">
            <TableOfContents />
            <RelatedTerms current={term} relatedSlugs={term.relatedSlugs} />
          </div>
        </aside>
      </div>
    </div>
  );
}
