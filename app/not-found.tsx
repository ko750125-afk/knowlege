import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center gap-6 px-4 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">404</p>
      <h1 className="text-3xl font-bold tracking-tight">?�이지�?찾을 ???�습?�다</h1>
      <p className="text-muted-foreground">
        주소가 바뀌었거나 ?�직 ?�성?��? ?��? ?�키?????�어?? 마스??맵에???�시 출발??보세??
      </p>
      <Button asChild>
        <Link href="/">마스??맵으�?/Link>
      </Button>
    </div>
  );
}
