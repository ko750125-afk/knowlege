import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center gap-6 px-4 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">404</p>
      <h1 className="text-3xl font-bold tracking-tight">???? ?? ? ????</h1>
      <p className="text-muted-foreground">
        ??? ????? ?? ???? ?? ?? ??? ? ???. ??? ??? ?? ??? ???.
      </p>
      <Link href="/" className={buttonVariants()}>??? ???</Link>
    </div>
  );
}
