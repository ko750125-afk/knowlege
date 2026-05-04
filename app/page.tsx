import Link from "next/link";

import { CategoryCard } from "@/components/wiki/CategoryCard";
import { CATEGORIES } from "@/lib/categories";
import { getAllTerms } from "@/lib/mdx";
import { buttonVariants } from "@/components/ui/button";

export default function HomePage() {
  const terms = getAllTerms();
  const counts = CATEGORIES.map((c) => ({
    ...c,
    count: terms.filter((t) => t.category === c.id).length,
  }));

  return (
    <div className="mx-auto max-w-[1600px] space-y-12 px-4 py-10 md:px-6 md:py-14">
      <section className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary/10 via-background to-violet-500/5 px-6 py-10 md:px-10 md:py-14">
        <div className="relative z-10 max-w-3xl space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Vibe Coding Wiki
          </p>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            개발의 모든 것
            <span className="block text-primary">바이브 코딩 위키</span>
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            가장 현대적이고 효율적인 개발 방식, <strong className="text-foreground">AI 네이티브 코딩</strong>부터
            <strong className="text-foreground">성공적인 배포</strong>까지
            <strong className="text-foreground">한 곳에서</strong> 모든 노하우를 확인하세요.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/wiki/4-ai-native" className={buttonVariants({ size: "lg" })}>
              AI 네이티브 가이드
            </Link>
            <Link href="/wiki/1-source-control" className={buttonVariants({ variant: "outline", size: "lg" })}>
              GitHub 워크플로우
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">6개 카테고리 지식</h2>
            <p className="text-muted-foreground">
              원하는 분야의 전문 지식을 바로 찾아보세요.
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            총 <span className="font-semibold text-foreground">{terms.length}</span>개의 용어
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {counts.map((c) => (
            <CategoryCard key={c.id} category={c} termCount={c.count} />
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-dashed border-border bg-muted/20 px-6 py-8 text-center text-sm text-muted-foreground">
        <p>
          본 위키는 <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">content/wiki/*/*.mdx</code>{" "}
          파일을 기반으로 자동 생성되며, <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">git push</code> 시
          Vercel을 통해 즉시 배포됩니다.
        </p>
      </section>
    </div>
  );
}
