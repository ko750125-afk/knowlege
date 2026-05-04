import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center gap-6 px-4 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">404</p>
      <h1 className="text-3xl font-bold tracking-tight">페이지를 찾을 수 없습니다</h1>
      <p className="text-muted-foreground">
        주소가 바뀌었거나 아직 작성되지 않은 위키일 수 있어요. 마스터 맵에서 다시 출발해 보세요.
      </p>
      <Button asChild>
        <Link href="/">마스터 맵으로</Link>
      </Button>
    </div>
  );
}
