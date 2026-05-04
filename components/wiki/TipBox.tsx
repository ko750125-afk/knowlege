import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function TipBox({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "my-6 rounded-xl border border-amber-500/35 bg-amber-400/12 px-4 py-3 text-sm shadow-sm backdrop-blur-sm",
        "dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-50",
        "text-amber-950",
        className,
      )}
    >
      {children}
    </div>
  );
}
