import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function MnemonicBox({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "my-6 rounded-xl border border-violet-500/35 bg-violet-500/10 px-4 py-3 text-sm shadow-sm",
        "dark:border-violet-400/30 dark:bg-violet-950/35 dark:text-violet-50",
        "text-violet-950",
        className,
      )}
    >
      {children}
    </div>
  );
}
