import type { CategoryMetaFile } from "@/lib/types";

export const CATEGORY_ORDER = [
  "1-source-control",
  "2-frontend",
  "3-backend-db",
  "4-ai-native",
  "5-api-auth",
  "6-infrastructure",
] as const;

export type CategoryId = (typeof CATEGORY_ORDER)[number];

export interface CategoryConfig {
  id: CategoryId;
  /** Short label for cards */
  labelKo: string;
  labelEn: string;
  emoji: string;
  /** Tailwind gradient classes for category cards */
  gradient: string;
  /** Border / accent ring */
  accentRing: string;
}

export const CATEGORIES: readonly CategoryConfig[] = [
  {
    id: "1-source-control",
    labelKo: "코드 창고 & 작업",
    labelEn: "Source Control",
    emoji: "📦",
    gradient: "from-amber-500/25 via-orange-500/15 to-transparent",
    accentRing: "ring-amber-500/30",
  },
  {
    id: "2-frontend",
    labelKo: "프론트엔드",
    labelEn: "Frontend",
    emoji: "🎨",
    gradient: "from-violet-500/25 via-fuchsia-500/15 to-transparent",
    accentRing: "ring-violet-500/30",
  },
  {
    id: "3-backend-db",
    labelKo: "백엔드 & DB",
    labelEn: "Backend & DB",
    emoji: "🗄️",
    gradient: "from-emerald-500/25 via-teal-500/15 to-transparent",
    accentRing: "ring-emerald-500/30",
  },
  {
    id: "4-ai-native",
    labelKo: "AI 코딩 & 프롬프트",
    labelEn: "AI Native",
    emoji: "🤖",
    gradient: "from-sky-500/25 via-cyan-500/15 to-transparent",
    accentRing: "ring-sky-500/30",
  },
  {
    id: "5-api-auth",
    labelKo: "연결 & 통신",
    labelEn: "API & Auth",
    emoji: "🔑",
    gradient: "from-rose-500/25 via-pink-500/15 to-transparent",
    accentRing: "ring-rose-500/30",
  },
  {
    id: "6-infrastructure",
    labelKo: "배포 & 환경",
    labelEn: "Infrastructure",
    emoji: "☁️",
    gradient: "from-blue-500/25 via-indigo-500/15 to-transparent",
    accentRing: "ring-blue-500/30",
  },
] as const;

export function isCategoryId(value: string): value is CategoryId {
  return (CATEGORY_ORDER as readonly string[]).includes(value);
}

export function getCategoryConfig(id: string): CategoryConfig | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

/** Merge file _meta.json (if present) with static config */
export function displayCategoryTitle(
  id: CategoryId,
  fileMeta?: CategoryMetaFile | null,
): string {
  if (fileMeta?.title) return fileMeta.title;
  const c = getCategoryConfig(id);
  return c ? `${c.emoji} ${c.labelKo}` : id;
}
