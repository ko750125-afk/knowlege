import Link from "next/link";

import { CategoryCard } from "@/components/wiki/CategoryCard";
import { CATEGORIES } from "@/lib/categories";
import { getAllTerms } from "@/lib/mdx";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const terms = getAllTerms();
  const counts = CATEGORIES.map((c) => ({
    ...c,
    count: terms.filter((t) => t.category === c.id).length,
  }));

  return (
    <div className="mx-auto max-w-[1600px] space-y-12 px-4 py-10 md:px-6 md:py-14">
      <section className="relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-br from-primary/10 via-background to-violet-500/5 px-6 py-10 md:px-10 md:py-14">
        <div className="relative z-10 max-w-3xl space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Vibe Coding Wiki
          </p>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            바이브 코딩
            <span className="block text-primary">마스터 맵</span>
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            용어만 외우는 사전이 아니라, <strong className="text-foreground">AI 프롬프트 꿀팁</strong>·
            <strong className="text-foreground">주의할 점</strong>·
            <strong className="text-foreground">한 줄 암기</strong>를 쌓아가는 실장님만의 공략집입니다.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild size="lg">
              <Link href="/wiki/4-ai-native">AI 코딩부터 보기</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/wiki/1-source-control">GitHub 흐름부터</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">6개 축으로 정리</h2>
            <p className="text-muted-foreground">
              카드를 누르면 해당 카테고리 용어 목록으로 이동합니다.
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            총 <span className="font-semibold text-foreground">{terms.length}</span>개 용어
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {counts.map((c) => (
            <CategoryCard key={c.id} category={c} termCount={c.count} />
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-dashed border-border/80 bg-muted/20 px-6 py-8 text-center text-sm text-muted-foreground">
        <p>
          새 용어는 <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">content/wiki/…/*.mdx</code>{" "}
          파일을 복사해 만든 뒤, <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">git push</code>만
          하면 Vercel에 반영됩니다.
        </p>
      </section>
    </div>
  );
}
