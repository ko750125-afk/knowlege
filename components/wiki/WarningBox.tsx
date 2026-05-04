import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function WarningBox({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "my-6 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm shadow-sm",
        "dark:border-red-400/35 dark:bg-red-950/40 dark:text-red-50",
        "text-red-950",
        className,
      )}
    >
      {children}
    </div>
  );
}
