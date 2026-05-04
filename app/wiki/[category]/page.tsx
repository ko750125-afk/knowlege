import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { TermCard } from "@/components/wiki/TermCard";
import { buttonVariants } from "@/components/ui/button";
import { CATEGORIES, getCategoryConfig, isCategoryId } from "@/lib/categories";
import { getTermsByCategory } from "@/lib/mdx";

type Props = { params: { category: string } };

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = params;
  const cfg = getCategoryConfig(category);
  if (!cfg) return { title: "카테고리" };
  return {
    title: `${cfg.labelKo} (${cfg.labelEn})`,
    description: `${cfg.labelKo} 카테고리 용어 목록`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = params;
  if (!isCategoryId(category)) notFound();

  const cfg = getCategoryConfig(category);
  const terms = getTermsByCategory(category);
  if (!cfg) notFound();

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            홈
          </Link>
          <span className="mx-2">/</span>
          <span>{cfg.emoji}</span>
        </p>
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{cfg.labelKo}</h1>
        <p className="max-w-2xl text-muted-foreground">
          {cfg.labelEn} 분야의 핵심 지식들입니다. AI와 함께 개발하며 자주 마주치는 용어들을 정리했습니다. 카드를 클릭하여 상세 내용을 확인하세요.
        </p>
        <Link href="/" className={buttonVariants({ variant: "outline", size: "sm" })}>
          전체 지식 지도로 돌아가기
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {terms.map((t) => (
          <TermCard key={t.slug} term={t} />
        ))}
      </div>
    </div>
  );
}
