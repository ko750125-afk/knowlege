import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export function WikiIcon({
  name,
  className,
}: {
  name?: string;
  className?: string;
}) {
  if (!name) {
    return <LucideIcons.BookOpen className={cn("size-5", className)} aria-hidden />;
  }
  const Icon = (LucideIcons as unknown as Record<string, LucideIcon | undefined>)[name];
  if (!Icon) {
    return <LucideIcons.CircleHelp className={cn("size-5", className)} aria-hidden />;
  }
  return <Icon className={cn("size-5", className)} aria-hidden />;
}
